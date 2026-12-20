# Test report

## Automated integration tests

Executed against a real temporary MongoDB 7.0.24 server using Mongoose, Supertest and the Node.js test runner. No mock collection was used.

Result: **9 passed, 0 failed**.

| Check | Result |
| --- | --- |
| Health API reports connected database | Pass |
| POST, GET single record, GET list and stored record | Pass |
| PATCH changes stage and notes without losing original fields | Pass |
| DELETE removes document and GET returns 404 | Pass |
| Required fields, invalid calendar date, unknown stage, unsafe URL | Pass |
| Invalid update and non-string field leave stored data unchanged | Pass |
| Search and stage filter; special characters treated literally | Pass |
| Invalid and nonexistent IDs return 400 and 404 | Pass |
| Malformed JSON and unknown API route return errors | Pass |

The initial test startup in the development environment failed while creating MongoDB's Unix-domain socket. Starting the temporary instance with `--nounixsocket` resolved the environment-specific issue. The tests were rerun successfully.

## Browser checks

Performed using automated Chromium browser interaction against the production React build, Express API and real temporary MongoDB with fictional demo data.

| Workflow | Result |
| --- | --- |
| Dashboard reads 6 seed records | Pass |
| New application form submits and count becomes 7 | Pass |
| Search narrows the list to matching company | Pass |
| Edit stage to Interview and verify MongoDB directly | Pass |
| Filter to a nonmatching status and show empty state | Pass |
| Clear filters and open Follow-ups view | Pass |
| Confirm deletion and verify MongoDB record is removed | Pass |
| Reload returns remaining 6 persisted records | Pass |
| Mobile viewport has no whole-page horizontal overflow | Pass |
| No JavaScript page errors during the workflow | Pass |

Screenshots were taken from the running application: `dashboard.png`, `add-application.png`, and `mobile.png`. The responsive mobile table was revised to card-like rows and the browser check was rerun.

## How to reproduce and extend

```bash
npm ci
npm test
npm run build
npm run demo
```

Open http://localhost:5000 and repeat the browser checks. Validate blank required fields and invalid links. Create and edit a record, reload the page, then delete it. Confirm the dashboard updates and errors are understandable.

The browser smoke check was run during development; the included automated reusable suite is the API integration test suite. Production deployment, load testing, multi-user access control, external notification delivery and all browser/device combinations are outside this prototype's scope.
