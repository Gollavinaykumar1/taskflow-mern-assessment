# AI Development Activity Record — TaskFlow

> **Evidence integrity note:** This document records only work that can be substantiated from the repository history and this development process. It does not claim that the Code0 VS Code extension was used. Do not submit this document as proof of Code0 usage.

## Project

**TaskFlow — Personal Task Management App**  
Repository: https://github.com/Gollavinaykumar1/taskflow-mern-assessment

## AI-assisted development activities recorded so far

### 1. Technical walkthrough and architecture documentation

- **Goal:** Make the existing MERN request flow easier to understand and explain.
- **Work recorded:** A technical walkthrough was prepared on a separate documentation branch, covering the React-to-Express-to-Mongoose-to-MongoDB flow, CRUD operations, validation, error handling, testing, and interview topics.
- **Verification status:** Documentation was created; this is documentation work, not evidence of Code0 extension usage.
- **Evidence:** See the `improvements/technical-docs` branch and `docs/TECHNICAL_WALKTHROUGH.md`.

### 2. Backend malformed-JSON error handling

- **Goal:** Return a client-error response for malformed JSON rather than treating it as an internal server failure.
- **Work recorded:** A backend middleware change and an integration-test addition were committed on `improvements/backend-error-handling`.
- **Files reported as changed:** `server/middleware/errorMiddleware.js` and `server/tests/taskApi.integration.test.js`.
- **Verification status:** The change and test were added, but test execution/CI success was not confirmed at the time this record was prepared.
- **Evidence:** https://github.com/Gollavinaykumar1/taskflow-mern-assessment/pull/1

## Code0 extension usage

**Status: Not verified / no Code0 session evidence recorded yet.**

The activities above must not be described as Code0 activities. To complete the assessment's Code0 requirement, use the Code0 VS Code extension for three to five real development tasks, then record for each task:

1. The actual prompt entered into Code0.
2. The relevant Code0 response or proposed changes.
3. The code changes actually accepted.
4. The independent checks performed (tests, manual checks, or review).
5. The observed outcome, including failures or limitations.

Do not invent prompts, outputs, screenshots, test results, or extension activity.

## Submission readiness

This file is a transparent progress record, **not final evidence that the Code0 requirement has been met**. Update it only after genuine Code0-assisted work and verification have taken place.
