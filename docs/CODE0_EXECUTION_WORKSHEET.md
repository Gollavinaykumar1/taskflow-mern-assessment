# Code0 Execution Worksheet — TaskFlow

**Purpose:** Complete the Frigga Cloud requirement to use the Code0 VS Code extension for three to five real development activities.

**Current status: PLANNED — NOT YET EXECUTED.**  
This worksheet contains prompts to run in Code0. It is not proof that Code0 has already been used. After each activity, replace the pending fields with the actual Code0 output, accepted code changes, and verification results. Do not mark an activity complete unless you performed it in the Code0 extension.

Repository: https://github.com/Gollavinaykumar1/taskflow-mern-assessment

---

## Activity 1 — Understand the existing application architecture

**Goal:** Understand the actual TaskFlow code before changing it.

**Prompt to run in Code0:**

> Inspect this TaskFlow MERN repository. Trace one complete task-creation request from the React UI through the API client, Express route/controller, Mongoose model, and MongoDB. Refer to actual file paths and functions. Do not modify files. Identify any uncertainty rather than guessing.

**After running, record:**
- Code0 response and file paths it identified: PENDING
- My own explanation of the request flow: PENDING
- How I checked the explanation against source code: PENDING

## Activity 2 — Review and improve a React component

**Goal:** Identify a real maintainability or usability issue in the existing frontend.

**Prompt to run in Code0:**

> Review the existing React task-list and task-form implementation. Identify one concrete issue affecting component separation, state handling, accessibility, or error/loading states. Cite the exact file and code location. Propose the smallest safe improvement. Do not modify files until you explain the change and its risks.

**After running, record:**
- Confirmed issue: PENDING
- Code0 suggestion: PENDING
- Change actually accepted (or reason for rejecting it): PENDING
- Manual/browser verification: PENDING

## Activity 3 — Review an Express API and validation

**Goal:** Check whether an existing task API handles invalid input consistently.

**Prompt to run in Code0:**

> Inspect the existing Express task API routes, controllers, and validation. Check required fields, invalid identifiers, missing records, HTTP status codes, and error responses. Use the repository's actual implementation; do not invent files or endpoints. Recommend one specific improvement and corresponding integration tests. Do not edit files yet.

**After running, record:**
- Endpoint and files inspected: PENDING
- Confirmed gap (if any): PENDING
- Implemented change: PENDING
- Test command and actual result: PENDING

## Activity 4 — Review MongoDB/Mongoose integration

**Goal:** Validate the actual Task model and database operations.

**Prompt to run in Code0:**

> Inspect the Task Mongoose schema and the code that creates, reads, updates, and deletes tasks. Check schema constraints, data types, update validation, and handling of missing records. Report only issues supported by the code. Suggest one targeted improvement and a test for it. Do not modify files yet.

**After running, record:**
- Model and database files inspected: PENDING
- Confirmed issue or finding: PENDING
- Change actually accepted: PENDING
- Test or manual verification and result: PENDING

## Activity 5 — Debug or add an automated test

**Goal:** Use a real failing case or uncovered edge case, not a fabricated bug.

**Prompt to run in Code0:**

> Inspect the existing automated tests for TaskFlow. Identify an important untested edge case based on the actual API behavior. Propose a test using the repository's existing test framework and conventions. Do not claim the test passes unless it is executed. Explain what the test proves and what it does not prove.

**After running, record:**
- Test gap identified: PENDING
- Test added or change made: PENDING
- Exact command executed: PENDING
- Actual output/pass count: PENDING

---

## Evidence checklist for each completed activity

- [ ] Prompt actually entered in the Code0 VS Code extension
- [ ] Actual Code0 response retained
- [ ] Relevant source files and diff reviewed
- [ ] Any suggested code change independently understood
- [ ] Relevant test or manual check executed
- [ ] Actual result recorded, including failures
- [ ] Screenshot or other genuine session evidence saved, if requested/available

## Final status

**Do not submit this worksheet as completed Code0 evidence while any activity remains pending.** The assessment asks for three to five activities where Code0 was actually used, what it helped with, what was independently verified, and the final outcome.

Once at least three activities have genuinely been executed and verified, update the README with an accurate summary and link this completed record.
