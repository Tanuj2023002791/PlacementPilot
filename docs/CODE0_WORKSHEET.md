# Code0 activity worksheet

**The Code0 extension is a required part of the assessment. This is a worksheet, not a claim that Code0 has already been used.** Complete the suggested tasks in VS Code and record what actually occurred. Do not submit invented results.

1. Open this folder in VS Code.
2. Open Extensions (Ctrl+Shift+X), search for Code0 by Frigga, and install it from https://marketplace.visualstudio.com/items?itemName=frigga.code0.
3. Open Code0 using its installed interface. Select the relevant files and ask the suggested questions below. If a suggestion is useful, make a small, understood change. Do not blindly accept all suggested edits.
4. Run the corresponding check locally. Record the prompt, actual suggestion, specific change (or why no change was accepted), independent verification and result.
5. Replace the pending Code0 section of README with a summary of 3–5 actual activities.

## Suggested activities

| Activity | Suggested prompt to Code0 | Independent check |
| --- | --- | --- |
| Understand the architecture | "Explain how a new application flows from ApplicationForm.jsx to MongoDB. Identify the relevant functions and files." | Follow the call chain yourself and add a record using the UI. Explain request and response. |
| API validation review | "Review validateApplication.js and Application.js for missing fields, invalid dates, unsafe URLs and edge cases. Suggest one small improvement with a test." | Read the validation rules, implement only a justified change and run npm test. |
| Frontend refactoring | "Review App.jsx and the application table. Suggest a maintainable small refactor without changing functionality." | Review the diff, run npm run build, and test add/edit/search in the browser. |
| API testing and debugging | "Review applications.test.js. Suggest one additional test for a meaningful error case and explain its expected result." | Independently determine the expected HTTP status, add an assertion, run npm test and record the result. |

## Complete this actual activity log

| Activity and date | Actual Code0 suggestion | Change you made or decision | What you independently verified | Final outcome |
| --- | --- | --- | --- | --- |
| 1. | | | | |
| 2. | | | | |
| 3. | | | | |
| 4. | | | | |

Optional: save screenshots of your Code0 interactions if permitted, but never include API keys, MongoDB credentials, login details or other private information.
