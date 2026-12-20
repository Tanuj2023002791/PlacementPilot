# PlacementPilot

A MERN-stack campus placement and job application tracker. Students often manage multiple applications, deadlines and interviews using scattered notes or spreadsheets. PlacementPilot makes it easy to track each opportunity from application to outcome in one workspace.

## Features

- Add, view, edit and delete job applications with persistent MongoDB storage.
- Track five stages: Applied, Assessment, Interview, Offer and Rejected.
- Record application dates, follow-up dates, job type, location, posting link and notes.
- View dashboard metrics, stage breakdown and upcoming or overdue follow-ups.
- Search company, role or location; filter by stage and sort records.
- Responsive React interface with loading, empty, validation, confirmation and error states.
- RESTful Express API with request validation and defensive database updates.

## Screenshots

The screenshots show fictional example applications.

| Dashboard | Add application |
| --- | --- |
| ![Dashboard with summary, pipeline and applications](docs/dashboard.png) | ![Add application form](docs/add-application.png) |

[Mobile screenshot](docs/mobile.png)

## Tech stack

| Layer | Technology |
| --- | --- |
| UI | React, JavaScript, CSS, Lucide icons, Vite |
| API | Node.js, Express |
| Database | MongoDB, Mongoose |
| Testing | Node.js test runner, Supertest, MongoDB Memory Server |
| Development | npm workspaces, Git, VS Code |

## Architecture

```mermaid
flowchart LR
    U[User] --> R[React UI]
    R <-->|Fetch / JSON| E[Express API]
    E --> V[Validation and routes]
    V --> C[Controllers]
    C --> M[Mongoose model]
    M <--> D[(MongoDB)]
```

After a user submits the application form, React sends the data to Express. Middleware validates the request; the controller calls the Mongoose model to persist it in MongoDB. Express returns JSON and React updates the corresponding record and derived dashboard counts.

```text
PlacementPilot/
├── client/
│   ├── src/
│   │   ├── components/       # Reusable table, form, confirmation dialog
│   │   ├── App.jsx           # Dashboard, views, state and filters
│   │   ├── api.js            # Centralized HTTP request handling
│   │   ├── utils.js          # Dates, statuses and helpers
│   │   └── styles.css        # Responsive styling
│   ├── index.html
│   └── vite.config.js
├── server/
│   ├── src/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── app.js            # Express configuration
│   │   ├── index.js          # Database connection and server startup
│   │   ├── seed.js           # Optional persistent sample data
│   │   ├── sampleData.js     # Fictional sample records
│   │   └── demo.js           # Temporary MongoDB demonstration
│   ├── test/
│   └── .env.example
├── docs/
├── package.json
├── package-lock.json
└── README.md
```

## Installation

Prerequisites: Node.js 20.19+ (22 LTS recommended), npm, and MongoDB Community Server locally or a MongoDB Atlas cluster for persistent use.

Open the project folder in VS Code, then run in the terminal:

```bash
npm ci
```

### Quick demonstration (no manually installed MongoDB)

```bash
npm run demo
```

Open **http://localhost:5000**. The script builds the React UI and starts a real, temporary MongoDB server with six fictional applications. The first run may download a MongoDB binary. Data persists while the demo is running, but **is deleted when the demo stops**. A compatible local MongoDB version can be supplied if the binary fails to download.

### Persistent development setup

1. Copy `server/.env.example` to `server/.env`.

   On Windows PowerShell:

   ```powershell
   Copy-Item server/.env.example server/.env
   ```

   On macOS/Linux:

   ```bash
   cp server/.env.example server/.env
   ```

2. Start a local MongoDB service or use a MongoDB Atlas connection URI in `server/.env`. For a local server:

   ```env
   PORT=5000
   MONGODB_URI=mongodb://127.0.0.1:27017/placementpilot
   ```

   Keep the real URI and credentials out of Git; `.env` is ignored.

3. Optionally load the sample data (only inserts into an empty database).

   ```bash
   npm run seed
   ```

4. Start the React development server and Express API together:

   ```bash
   npm run dev
   ```

   UI: http://localhost:5173. API: http://localhost:5000/api/health. Vite proxies API requests to Express on port 5000.

### Production build

```bash
npm run build
npm start
```

Express serves the built React interface and API on the same origin. Set `MONGODB_URI` and `PORT` in the host environment or in `server/.env` before starting.

For a local, persistent Docker database, run `docker compose up -d` in the project directory if you have Docker installed.

## API documentation

All successful create/update/read responses contain an `application` object, while list responses contain `applications`.

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | /api/health | API and database readiness |
| GET | /api/applications | List applications; optional `search` and `status` parameters |
| GET | /api/applications/:id | View one application |
| POST | /api/applications | Add application (201) |
| PATCH | /api/applications/:id | Update selected fields (200) |
| DELETE | /api/applications/:id | Delete application (204) |

Example POST to `/api/applications`:

```json
{
  "company": "Example Technologies",
  "role": "Software Developer Intern",
  "type": "Internship",
  "status": "Applied",
  "dateApplied": "2026-12-18",
  "followUpDate": "2026-12-24",
  "location": "Hyderabad",
  "link": "",
  "notes": "Review application again next week."
}
```

Company, role and dateApplied are required. Unknown fields are not written to the database. Only HTTP(S) posting URLs are accepted. Invalid input returns 400 with a message and applicable field errors. Valid IDs with no record return 404. Deleting a record returns 204 with no body.

## Testing

```bash
npm test
npm run build
```

The tests start a real disposable MongoDB instance. On a first run, a binary may be downloaded. Alternatively, set `MONGODB_TEST_URI` to a dedicated MongoDB server; the tests create and drop an isolated, uniquely named database.

The automated integration suite checks health, create/read/list, update, delete, validation, search and filter, malformed IDs, missing documents, invalid JSON and unknown API routes. See [test report](docs/TESTING.md) for the result and browser checks.

## AI Development Experience – Code0

I used the Code0 VS Code extension during the development and review of PlacementPilot.

| Activity | How Code0 Helped | Independent Verification and Outcome |
|---|---|---|
| Architecture Analysis | Explained the MERN architecture, REST APIs, MongoDB schema and data flow. | Verified application functionality through CRUD operations. |
| Debugging | Identified the Windows compatibility issue with the MongoMemoryServer startup configuration. | Corrected the configuration and verified successful application startup. |
| Code Quality Review | Analyzed controllers, validation middleware and potential security limitations. | Identified authentication, pagination and error handling as future improvements. |
| Testing | Reviewed existing API integration tests and suggested an empty PATCH request test. | Reviewed the expected HTTP 400 response and database integrity requirements. |

Code0 helped improve my understanding of the application, identify compatibility issues, evaluate code quality and improve test coverage.

## Known limitations

- Single-user local prototype; there is no login, access control or multi-user data isolation. Do not expose it publicly with personal data. A public source-code repository is safe if secrets and private data are excluded.
- Follow-ups are displayed inside the app; no email or push reminders are sent.
- Dashboard filters operate over the full loaded dataset. Pagination is not implemented.
- Temporary demo storage is cleared when stopped; use local or Atlas MongoDB for persistent storage.
- No live production deployment is included; the local demonstration and screenshots can be used for evaluation.

## Submission

Make a **public GitHub repository**, commit the source files (not `node_modules/`, `.env`, or build output), complete the Code0 activity documentation, and share the repository link. The [submission checklist](docs/SUBMISSION.md) has commands and a suggested email.
