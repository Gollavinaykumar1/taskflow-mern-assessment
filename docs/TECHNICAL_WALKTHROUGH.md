# TaskFlow Technical Walkthrough

This document explains the current implementation in the repository. It is intended as a study and interview-preparation guide; it does not claim that additional features or tests have been implemented.

## 1. Architecture at a glance

TaskFlow uses a React client, an Express REST API, Mongoose for data modelling, and MongoDB for persistence.

```text
React UI (client/src/App.jsx)
        |
        | taskService.js uses fetch()
        v
Express app (server/server.js)
        |
        | /api/tasks
        v
Task routes (server/routes/taskRoutes.js)
        |
        v
Task controllers (server/controllers/taskController.js)
        |
        v
Mongoose Task model (server/models/Task.js)
        |
        v
MongoDB
```

The frontend does not connect directly to MongoDB. It sends HTTP requests to the backend; the backend validates the request and performs database operations.

## 2. Create-task request: end-to-end flow

1. The user clicks **Add Task**. In `App.jsx`, `openCreate()` clears the form state and opens the modal.
2. The user enters a title and optional description, then submits the form. `saveTask(event)` calls `event.preventDefault()`, checks that the trimmed title is not empty, and sets the saving state.
3. For a new task, the component calls `taskService.create({ title, description })`.
4. In `taskService.js`, the shared `request()` helper sends a `POST` request to `/tasks`, serializing the object with `JSON.stringify()` and setting the JSON content type.
5. In `server.js`, `express.json()` parses the JSON request body. The app mounted the task router at `/api/tasks`, so the router's `POST /` handler maps to `createTask`.
6. `createTask` checks that `title` is a non-empty string and that `description` is a string. It trims both values before calling `Task.create()`.
7. The Mongoose schema in `Task.js` applies its own constraints: title is required, trimmed, between 1 and 120 characters; description defaults to an empty string and is limited to 1000 characters; completed defaults to false. Mongoose writes the new document to MongoDB.
8. The controller returns HTTP `201 Created` with JSON shaped like `{ success: true, data: task }`.
9. The frontend request helper parses the JSON and throws an error if the HTTP response is not successful or the API reports `success: false`.
10. On success, `saveTask` closes the modal, displays a notice, and calls `loadTasks()`. The refreshed list is stored in React state and rendered.

## 3. Read, update, and delete flows

- **Read:** `loadTasks()` calls `taskService.getAll()`. The API's `GET /api/tasks` controller uses `Task.find().sort({ createdAt: -1 })`, returning newest tasks first.
- **Update:** `taskService.update(id, updates)` sends `PUT /api/tasks/:id`. The controller validates the MongoDB ObjectId, accepts only the supported title, description, and completed fields, rejects an empty update, and calls `findByIdAndUpdate` with `new: true` and `runValidators: true`.
- **Complete/pending:** The UI sends an update with the inverse boolean value for `completed`. On success, it updates the matching task in local React state.
- **Delete:** The UI asks for confirmation, then calls `DELETE /api/tasks/:id`. The controller validates the ID, deletes the document, and returns a success response. The UI removes the task from local state.

## 4. Important implementation details

- `useState` holds tasks, filters, search text, modal fields, loading/saving state, and messages.
- `useEffect` loads tasks on initial render and clears temporary notices.
- `useMemo` derives dashboard statistics and the filtered task list.
- `useCallback` keeps the `loadTasks` function stable for the loading effect.
- The service module centralizes API URL configuration, JSON headers, network errors, and unsuccessful-response handling.
- Express middleware parses JSON, configures CORS, handles unknown routes, and centralizes errors.
- The API returns `400` for invalid input/IDs, `404` when a valid ID has no matching task, `201` for creation, and `200` for successful reads/updates/deletes.

## 5. How to independently verify the implementation

Run the backend tests:

```bash
cd server
npm install
npm test
```

Build the frontend:

```bash
cd client
npm install
npm run build
```

Run the app using the setup instructions in the main README. Then verify these cases manually:

1. Create a task with a title and no description.
2. Try to submit a blank title.
3. Create a task with a description.
4. Search by a word in the title and then by a word in the description.
5. Filter pending and completed tasks.
6. Mark a task complete, refresh the browser, and confirm the status persists.
7. Edit the title and description.
8. Delete a task and confirm it disappears.
9. Stop the backend temporarily and observe the frontend network-error message.

The backend integration tests use an in-memory MongoDB instance. They test API behavior without requiring a separately running database. The current repository does not include browser-based end-to-end tests.

## 6. Interview questions to practise

Be able to answer these in your own words, then point to the relevant source file:

1. Why does the React app call an Express API instead of connecting directly to MongoDB?
2. What is the difference between a route and a controller?
3. What does Mongoose schema validation protect against?
4. Why validate an ObjectId before querying MongoDB?
5. Why does the update operation use `runValidators: true`?
6. What is the difference between HTTP `400`, `404`, and `500`?
7. Why does the frontend refresh the list after creating a task?
8. What do unit/model tests and API integration tests each verify?
9. What happens when the backend is unavailable?
10. What are the limitations of a single-user task app without authentication?

Do not memorize these as scripts. Explain the actual code path and be ready to open the files and demonstrate it.
