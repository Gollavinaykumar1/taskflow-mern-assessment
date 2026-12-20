# Code0 Development Activity Worksheet

Use this worksheet while working in VS Code with the required Code0 extension. It is a recording template, not evidence that an activity has already been completed.

## Evidence rules

- Run Code0 on the actual repository and record the date and the exact task you gave it.
- Keep the prompt, relevant suggestion or diff, and the commands/tests you ran.
- Review every proposed change yourself. Do not accept generated code blindly.
- Record what you changed, what you rejected, why, and the observed test result.
- Never write that Code0 modified files if it only explained or reviewed them.
- Do not backdate activities or claim that a test passed unless you ran it and observed the result.
- If you are documenting the already-submitted assessment, preserve the original history. New work belongs to a clearly dated follow-up iteration.

## Activity 1 — Trace the create-task request

**Suggested Code0 prompt**

"Trace the create-task flow in this repository from the React form submission to the MongoDB write and the response back to React. Cite the exact files and functions. Do not change any files. Identify any assumptions that I should verify."

**Independent verification**

- Open `client/src/App.jsx` and locate `saveTask`.
- Open `client/src/services/taskService.js` and locate `create` and `request`.
- Trace the route and controller in `server/routes/taskRoutes.js` and `server/controllers/taskController.js`.
- Check the schema in `server/models/Task.js`.

**Record only after doing the work**

- Date:
- Code0 prompt actually used:
- Useful explanation:
- What I checked independently:
- Any correction to Code0:
- Outcome:

## Activity 2 — Improve one validation or error-handling case

**Suggested Code0 prompt**

"Inspect the task create/update API validation. Identify one concrete edge case that is not handled consistently. Propose the smallest safe change and explain the expected HTTP status and response. Do not edit files until I approve the plan."

**Independent verification**

- Decide whether the issue is real by reading the controller and schema.
- Make or approve a narrowly scoped change only if needed.
- Add or update a test that fails before the fix and passes after it.
- Run `cd server && npm test`.

**Record**

- Date:
- Actual issue found:
- Change actually made:
- Test added:
- Test command and observed result:
- What I independently verified:

## Activity 3 — Add a meaningful API integration test

**Suggested Code0 prompt**

"Review the existing Supertest API integration tests. Identify an important missing boundary case for task creation or update. Explain the expected status and response, then propose a test. Do not claim it passes until it is run."

**Independent verification**

- Read `server/tests/taskApi.integration.test.js`.
- Confirm the test exercises the real Express app and uses the in-memory MongoDB setup.
- Run the test and inspect the assertion output.

**Record**

- Date:
- Gap identified:
- Test actually added:
- Command and observed result:
- What the test proves:
- What it does not prove:

## Activity 4 — Review a frontend failure state

**Suggested Code0 prompt**

"Inspect the task form and API service for loading, saving, network-failure, and validation states. Identify one reproducible UX or accessibility issue. Explain the fix and propose a focused verification. Do not modify files yet."

**Independent verification**

- Reproduce the issue in the browser.
- Inspect the relevant React state and event handler.
- Make a small change only if justified.
- Run `cd client && npm run build` and manually repeat the affected workflow.

**Record**

- Date:
- Issue reproduced:
- Change actually made:
- Build result:
- Manual verification:
- Remaining limitation:

## Activity 5 — Review maintainability and explain trade-offs

**Suggested Code0 prompt**

"Review the current TaskFlow architecture for one maintainability risk. Explain at least two possible approaches, their trade-offs, and which is proportionate for this small assessment project. Do not make changes."

**Independent verification**

- Compare the recommendation with the current project size and requirements.
- Explain why you chose or rejected the suggestion.
- Do not add abstractions solely to make the project look more complex.

**Record**

- Date:
- Risk identified:
- Options considered:
- Decision and reasoning:
- Files changed, if any:
- Verification performed:

## Final evidence summary

| Activity | Actual Code0 use recorded? | Independent verification completed? | Evidence saved? |
|---|---|---|---|
| Trace create flow | Fill after completion | Fill after completion | Prompt/notes |
| Validation/error handling | Fill after completion | Fill after completion | Diff/test output |
| API integration test | Fill after completion | Fill after completion | Test output |
| Frontend failure state | Fill after completion | Fill after completion | Build/manual notes |
| Maintainability trade-off | Fill after completion | Fill after completion | Review notes |

Only include completed activities in a submission or interview explanation. An AI suggestion is not proof of implementation, and a passing backend test is not proof of browser end-to-end coverage.
