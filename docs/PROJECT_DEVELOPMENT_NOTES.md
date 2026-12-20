# TaskFlow — Project Development Notes

## 1. Project overview

TaskFlow is a personal task-management application built with the MERN stack. It provides a single dashboard for creating, viewing, editing, completing, searching, filtering, and deleting tasks.

This document describes the implementation visible in the repository. It is a technical project record, not a claim about which AI assistant or editor was used during development.

## 2. Technology stack

| Layer | Technology | Responsibility |
|---|---|---|
| Frontend | React 18, Vite, CSS | Dashboard, forms, task state, search and filters |
| API | Node.js, Express.js | REST endpoints and request handling |
| Data access | Mongoose | Task schema, validation, MongoDB operations |
| Database | MongoDB | Persistent task documents |
| Tests | Node test tooling and in-memory MongoDB (as configured in the server project) | Model and API integration coverage |
| CI | GitHub Actions | Runs the configured backend tests and frontend build |

## 3. Application flow

1. A user interacts with the React dashboard.
2. The frontend task service sends an HTTP request to the Express API.
3. Express routes the request to the task controller.
4. The controller uses the Mongoose Task model to read or modify task documents.
5. MongoDB stores the task data.
6. The API returns a JSON response and the frontend updates the displayed task state.

The backend separates routes, controllers, models, database configuration, and middleware so that each layer has a defined responsibility.

## 4. Implemented user workflows

- Create a task with a required title and optional description.
- Display the task list and summary counts.
- Search tasks by title or description.
- Filter tasks by all, pending, or completed status.
- Edit task details.
- Mark a task complete or pending.
- Delete a task.

## 5. API surface

| HTTP method | Route | Purpose |
|---|---|---|
| GET | `/api/health` | Health check |
| GET | `/api/tasks` | Retrieve tasks |
| POST | `/api/tasks` | Create a task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

Task data uses a required string title, an optional description, and a boolean completion status.

## 6. Validation and error handling

The backend uses the Mongoose model and API-layer logic to validate task data and return structured HTTP responses. Error middleware centralizes error handling. The backend test suite includes model validation and API cases such as invalid input, invalid identifiers, missing records, and CRUD behavior.

A malformed-JSON handling improvement and a corresponding integration-test addition are recorded separately in the pull request on the `improvements/backend-error-handling` branch. The presence of a test in the repository does not by itself establish that the test was executed successfully; check the actual test output or CI run before reporting a pass.

## 7. Verification commands

Run these commands in the relevant project directories and record the actual output:

Backend tests:

```bash
cd server
npm install
npm test
```

Frontend production build:

```bash
cd client
npm install
npm run build
```

Manual workflow checks should cover creating, editing, completing, searching, filtering, deleting, and refreshing the task list to confirm persistence.

## 8. Current scope and limitations

- The application is a single-user task manager; authentication and per-user task ownership are outside the current scope.
- Browser end-to-end automation such as Playwright or Cypress is not included in the documented test setup.
- A hosted demo URL is not documented in the README.
- Test and build outcomes must be reported from actual command output or the GitHub Actions run, not inferred from the existence of test files.

## 9. AI tool and Code0 disclosure

This file does not claim that Code0 was used. The repository's current evidence does not contain a verifiable Code0 session record. If Code0 is used later, add a separate activity record with the real prompt, actual response, resulting code diff, and independent verification result. Do not convert suggested tasks or this technical documentation into claims of completed Code0 activity.

## 10. Additional API validation improvement

The task update controller now uses an explicit allowlist for the supported update fields: `title`, `description`, and `completed`. Requests containing unsupported fields are rejected with HTTP 400 instead of silently ignoring those fields.

Integration tests were added for unsupported update properties, ensuring rejected updates do not change stored data, non-boolean completion values, and empty update payloads.

**Verification status:** The implementation and tests have been committed to this branch. The test suite has not been executed in this environment, so no passing test result is claimed. Run `cd server && npm test` and record the actual output before submission.

**AI attribution:** This improvement was prepared with ChatGPT assistance from repository inspection. It is not evidence of a Code0 extension session and must not be labelled as Code0-generated work.