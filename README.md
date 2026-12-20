# TaskFlow – Personal Task Management App

## Developer

Gollavinay Kumar

TaskFlow is a MERN application for managing daily tasks. Users can create, view, edit, delete, complete, search, and filter tasks. Task data is stored in MongoDB.

## Problem and core user workflow

Keeping track of personal to-dos across notes or messages can make it difficult to see what is pending and what has been completed. TaskFlow provides one simple dashboard for organizing that work.

A user can add a task with a title and optional description, review the task list, search by title or description, filter by status, edit task details, mark a task complete or pending, and delete a task. The dashboard summarizes total, pending, and completed tasks.

## Features

- Create tasks with a required title and optional description
- View all tasks and filter by all, pending, or completed
- Search tasks by title or description
- Edit task details and mark tasks complete or pending
- Delete tasks
- Dashboard summary with total, pending, completed, and completion progress
- Server-side validation and error handling

## Technology stack

- MongoDB with Mongoose
- Node.js and Express.js REST API
- React 18 with Vite
- CSS and Lucide React icons

## Project structure

```text
.github/workflows/ci.yml
client/
  src/
    services/taskService.js
    App.jsx
    App.css
    main.jsx
  index.html
  vite.config.js
server/
  config/db.js
  controllers/taskController.js
  middleware/errorMiddleware.js
  models/Task.js
  routes/taskRoutes.js
  tests/taskModel.test.js
  tests/taskApi.integration.test.js
  server.js
```

## Run locally in VS Code

### Prerequisites

- Node.js 18 or later
- MongoDB running locally, or a MongoDB Atlas connection string
- Visual Studio Code

### 1. Open the project

Clone the public repository or open the existing project folder in VS Code:

```bash
git clone https://github.com/Gollavinaykumar1/taskflow-mern-assessment.git
cd taskflow-mern-assessment
```

### 2. Install backend dependencies

Open a VS Code terminal:

```bash
cd server
npm install
```

Create `server/.env` using `server/.env.example` as a template and configure:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/taskflow
CLIENT_URL=http://localhost:5173
```

Use your own MongoDB Atlas connection string for `MONGO_URI` if you are using Atlas. Keep credentials private and never commit the real `.env` file.

Start the backend:

```bash
npm run dev
```

The API runs on `http://localhost:5000` by default. Check `http://localhost:5000/api/health` to verify that the API is available.

### 3. Install and start the frontend

Open a second VS Code terminal:

```bash
cd client
npm install
npm run dev
```

Open the Vite URL shown in the terminal (normally `http://localhost:5173`).

The frontend uses `http://localhost:5000/api` by default. If you run the API at another address, set `VITE_API_URL` in `client/.env` to the API base URL.

## Environment variables

Backend (`server/.env`):

- `PORT` – API port (default `5000`)
- `MONGO_URI` – MongoDB connection string
- `CLIENT_URL` – allowed frontend origin (normally `http://localhost:5173`)

Frontend (`client/.env`, optional):

- `VITE_API_URL` – API base URL (default `http://localhost:5000/api`)

Never commit real `.env` files or credentials.

## Application architecture

The application follows a simple client-server architecture:

1. React renders the TaskFlow interface and manages UI state.
2. The frontend service sends HTTP requests using `fetch()` to the Express REST API.
3. Express routes requests to the relevant task controller.
4. Controllers use the Mongoose Task model to validate and access task documents.
5. MongoDB stores the task documents.
6. Express returns JSON responses and React refreshes the displayed task data.

The backend is organized into configuration, routes, controllers, models, and middleware to keep responsibilities separate.

## API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | API health check |
| GET | `/api/tasks` | List tasks |
| POST | `/api/tasks` | Create a task |
| PUT | `/api/tasks/:id` | Update task fields |
| DELETE | `/api/tasks/:id` | Delete a task |

Task fields: `title` (required string), `description` (optional string), and `completed` (boolean).

## Tests and automated checks

Backend model validation and API integration tests:

```bash
cd server
npm test
```

Frontend production build:

```bash
cd client
npm run build
```

The GitHub Actions workflow in `.github/workflows/ci.yml` runs the backend test command and frontend production build on pushes and pull requests to `main`. Check the **Actions** tab for the latest run result.

The automated backend suite covers Task model validation and defaults, plus API integration tests for the health endpoint, task listing, task creation, validation errors, task updates, completion status, deletion, invalid IDs, and not-found responses. Browser end-to-end tests (for example, Playwright or Cypress) are not currently included. API integration tests use an in-memory MongoDB instance, so they do not require a separately running MongoDB service.

The application workflows have also been manually exercised: create, edit, delete, mark complete, search, and filter. For a fresh setup, verify the health endpoint, repeat the task workflows, and refresh the page to confirm that saved data remains available.

## Screenshots / demo

### TaskFlow Dashboard

![TaskFlow Dashboard](Screenshot%202026-12-18%20002138.png)

## AI-assisted development and Code0 evidence

This repository contains project documentation and code changes, but the available repository history does not establish that the Code0 VS Code extension was used. Therefore, no Code0 prompts, responses, or sessions are claimed here.

A project-specific worksheet is available at [`docs/CODE0_EXECUTION_WORKSHEET.md`](docs/CODE0_EXECUTION_WORKSHEET.md). It contains suggested tasks to carry out in Code0; those tasks are plans, not completed evidence. Record only prompts actually entered, responses actually received, changes actually accepted, and checks actually run.

Other development notes are documented in [`docs/PROJECT_DEVELOPMENT_NOTES.md`](docs/PROJECT_DEVELOPMENT_NOTES.md).

## Current limitations

- Authentication and multi-user accounts are outside the scope of this small assessment app; tasks are not associated with individual users.
- Browser end-to-end tests are not currently included. The backend API is covered by automated integration tests.
- A dashboard screenshot is included in the Screenshots / demo section. A separate hosted demonstration link is not currently included.
- Code0 review activities above document analysis and recommendations; they do not claim that suggested code changes were implemented.
