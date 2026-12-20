# Explain PlacementPilot

## 30-second project introduction

PlacementPilot is a full-stack placement tracker for students. It helps users organize internship and job applications, track recruitment stages, and manage follow-up dates. I used React for the interface, Express and Node.js to build REST APIs, and MongoDB to store records with Mongoose. The dashboard derives counts from application data, and the backend uses validation and structured error responses. I can demonstrate the complete create, read, update and delete workflow.

Use this introduction only after understanding and personally verifying the modules.

## Questions to be ready for

- **Why MERN?** JavaScript across frontend and backend; React component-based interface; MongoDB's document model matches an application record.
- **Where is data stored?** MongoDB documents within an applications collection. Mongoose defines schema, validation, timestamps and indexes.
- **How does creating an application work?** ApplicationForm collects inputs → api.create sends POST → validation middleware checks input → controller creates document through Mongoose → server returns 201 and record → React appends record and recomputes dashboard.
- **Why PATCH?** A status or notes change need not replace the whole record.
- **How do you handle errors?** Validate input, return 400 for invalid values, 404 for absent records and appropriate unexpected error responses. The UI shows mistakes and lets users retry.
- **Why not store data in localStorage?** The backend database provides persistence across browser sessions and a standardized API.
- **How do filters work?** React computes the visible records using status and case-insensitive matches; the server separately supports search and filter query parameters.
- **What are useState, useEffect, useMemo?** State holds the records/form/filter, effect loads initial data, memo recomputes derived values when dependencies change.
- **Where is the secret connection string?** server/.env or host environment. Never in source control.
- **How were database operations tested?** Supertest makes HTTP requests to Express and the suite queries a real disposable MongoDB instance to verify changes.
- **Limitations?** No login, no multi-user isolation, no notification delivery, no pagination. Discuss auth, per-user ownership, reminder jobs and server-side pagination as future improvements.
- **How did you use Code0?** Describe your own real activities with specific examples and how you verified every suggestion.
