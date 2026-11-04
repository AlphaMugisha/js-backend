# JavaScript Backend

## Overview

A Node.js backend project with a server entry point, a database connection module, model files, and a frontend folder. The repository also includes a package manifest and lockfile.

## Mission

Practise building a maintainable server-side application with JavaScript and a clear separation between server setup, data models, and the user interface.

## Goals

- Keep server startup and database configuration separate.
- Organize application data through models.
- Define and document API routes as they are implemented.
- Validate requests and return consistent error responses.
- Add tests for important backend behavior.
- Keep database credentials and signing secrets out of Git.

## Technology

- Node.js
- JavaScript
- Database integration (configured in `db.js`)
- Frontend files under `frontend/`

## Getting started

Requirements: Node.js and npm, plus the database service expected by `db.js`.

```bash
npm install
```

Create a private `.env` file using the environment variable names required by the project. Do not commit or share real database credentials or JWT secrets. Check `package.json` for the available run scripts.

## Repository structure

- `server.js` — server entry point
- `db.js` — database connection
- `models/` — data models
- `frontend/` — frontend files
- `package.json` — dependencies and scripts

## Security priorities

Any credentials previously committed publicly should be rotated. Remove secret files from tracking, add appropriate ignore rules, and review the full Git history separately. README changes alone do not revoke exposed credentials.
