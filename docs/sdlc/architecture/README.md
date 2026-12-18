# Architecture

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
## Overview

### ARCH-001 · approved · source: architecture:v1

A small three-part web notepad on Google Cloud. A React SPA calls a FastAPI API, which stores data in PostgreSQL on Cloud SQL. The frontend and API are on different origins.

- Frontend: React 19 SPA on Firebase Hosting.
- API: FastAPI 0.115, one Docker container on a Compute Engine VM in the client's Google Cloud project.
- Data: users, sessions and notes in PostgreSQL 16 on Cloud SQL, encrypted at rest by default.
- Auth: server-side sessions with an opaque token, sent as an Authorization Bearer header (no cookies).
- Privacy: every notes query is filtered by the signed-in user's id.
- Notes are listed by last edited and searched case-insensitively inside PostgreSQL.
- Autosave is a debounced update call.
- Account deletion removes the user, their sessions and their notes through cascading foreign keys.
- The sensitive-data notice is shown on the sign-up screen and in the signed-in footer.
- Energy-sector regulations are treated as not applicable, as recorded in the requirements for the owner to confirm. This is not legal advice.
- Version 1, status approved.

**Related:** ARCH-002, ARCH-003, ARCH-004, ARCH-012, ARCH-013

### ARCH-002 · approved · source: architecture:component:web_app

The Notepad web app (React 19) is the user-facing single-page app. It holds the session token and sends it as a Bearer header.

- Responsive screens: sign-up, sign-in, notes list, search, and editor with autosave status.
- Confirmation screens for delete-note and delete-account.
- Connection-needed messages.
- Sensitive-data notice on the sign-up screen and in the signed-in footer.
- Holds the session token and sends it as a Bearer header.
- Reads the API base URL from VITE_API_BASE_URL.

**Related:** ARCH-001, ARCH-003, ARCH-006

### ARCH-003 · approved · source: architecture:component:api

The Notepad API (FastAPI 0.115) handles authentication, note operations and account deletion. It scopes all data access to the signed-in user.

- Handles sign-up, sign-in and sign-out.
- Validates sessions on every notes call, with an idle timeout and revocation.
- Does note CRUD, list and search scoped to the signed-in user.
- Deletes accounts with all their data.
- Validates input and hashes passwords.
- Applies CORS for the frontend origin only.
- Returns clear success and error responses.

**Related:** ARCH-001, ARCH-002, ARCH-004, ARCH-006, ARCH-010

### ARCH-004 · approved · source: architecture:component:database

The Notes database (PostgreSQL 16) is the durable store for users, sessions and notes. Cloud SQL encrypts it at rest.

- Durable storage for users, sessions and notes.
- Enforces unique emails and cascading deletion.
- Serves list and search queries.
- Encrypted at rest by Cloud SQL.

**Related:** ARCH-001, ARCH-003, ARCH-009

### ARCH-005 · approved · source: architecture:critical_path:sign-in-session-validation

The user signs in and receives an opaque session token. Each protected request validates it against a stored hash.

- The user signs in with email and password and gets an opaque session token in the response body.
- The frontend sends the token as a Bearer header.
- Each protected request looks up the SHA-256 hash of the token.
- Revoked or idle-expired sessions are rejected.
- The last-seen time is slid forward on each valid request.
- Failures return one generic message, so the response does not reveal which detail was wrong.

**Related:** ARCH-003, ARCH-009, ARCH-010

### ARCH-006 · approved · source: architecture:critical_path:autosave

The editor saves after a short pause in typing. The first save creates the note and later saves update it.

- While typing, the editor waits for a short pause and then saves.
- The first save of a new note creates it. Later saves update title and body and bump updated_at.
- The UI shows Saving, Saved or Not saved.
- On a network error or a 401, it keeps the typed text and shows that the latest changes are not saved.
- An empty title is stored as an empty string and shown as Untitled.

**Related:** ARCH-002, ARCH-003, ARCH-009, ARCH-010

### ARCH-007 · approved · source: architecture:critical_path:list-and-search

List and search run one query scoped to the session user and ordered by last edit. Other users' notes cannot appear.

- List and search run one query filtered by the session user's id, ordered by updated_at descending.
- Search adds a case-insensitive match on title or body, with LIKE wildcards in the input escaped.
- Notes of other users cannot appear.
- Reading, editing or deleting another user's note id returns 404.

**Related:** ARCH-003, ARCH-009, ARCH-010

### ARCH-008 · approved · source: architecture:critical_path:account-deletion

After the user confirms in the UI, the API deletes the user in one transaction. Cascading foreign keys remove sessions and notes.

- The UI asks the user to confirm first.
- The API deletes the user row in one transaction.
- Foreign keys with ON DELETE CASCADE remove all sessions and notes.
- Any old token then fails validation.
- The frontend clears its token.

**Related:** ARCH-003, ARCH-004, ARCH-009, ARCH-010

### ARCH-009 · approved · source: architecture:entities

Three entities: users, sessions and notes. Sessions and notes belong to a user.

- users: id, email, password_hash, created_at
- sessions: id, user_id, token_hash, created_at, last_seen_at, revoked_at
- notes: id, user_id, title, body, created_at, updated_at
- Emails are unique.
- Deleting a user cascades to their sessions and notes.

**Related:** ARCH-004, ARCH-005, ARCH-007, ARCH-008

### ARCH-010 · approved · source: architecture:endpoints

The API exposes a health check, auth endpoints, account deletion and note CRUD with list/search.

- GET /health: liveness check for deployment.
- POST /auth/signup: create an account and sign in. Rejects invalid email, short password, or duplicate email (409 with a clear message).
- POST /auth/login: sign in. A wrong password or unknown email gives the same generic 401.
- POST /auth/logout: revoke the current session on the server.
- GET /auth/me: return the current user, used to check the session on load.
- DELETE /account: permanently delete the account, all sessions and all notes. The UI asks for confirmation first.
- GET /notes: list the user's notes, newest edited first. An optional q searches title and body, case-insensitive.
- POST /notes: create a note (also used by the first autosave).
- GET /notes/{id}: read one of the user's notes. Another user's id returns 404.
- PUT /notes/{id}: update title and body (manual save and autosave) and bump updated_at.
- DELETE /notes/{id}: permanently delete one of the user's notes.

**Related:** ARCH-003, ARCH-005, ARCH-006, ARCH-007, ARCH-008

### ARCH-011 · approved · source: architecture:deployment_nodes

Six deployment nodes on Google Cloud and GitHub: hosting, API VM, database, image registry, secrets and CI/CD.

- Web frontend (Firebase Hosting): static React 19 build served over HTTPS, with the API URL set through VITE_API_BASE_URL.
- API server (Compute Engine VM): one Docker container running FastAPI 0.115 with Uvicorn, behind a TLS-terminating reverse proxy on the VM that redirects HTTP to HTTPS.
- Database (Cloud SQL for PostgreSQL 16): encryption at rest (default), SSL required, automated backups.
- Image registry (Artifact Registry): stores the API Docker image.
- Secrets and settings (Secret Manager): holds DATABASE_URL and other secrets, read by the VM's service account.
- CI/CD (GitHub Actions with Workload Identity Federation): builds and pushes the image, deploys the API to the VM and the frontend to Firebase Hosting, with no long-lived keys.

**Related:** ARCH-001, ARCH-002, ARCH-003, ARCH-004

### ARCH-012 · approved · source: architecture:technology_decisions:frontend

Frontend: React 19, chosen over Vue and Svelte.

- Alternatives considered: Vue, Svelte.
- Rationale: covers the list, search box, editor with autosave status and responsive layout as a single-page app on Firebase Hosting.
- It uses plain-text rendering so symbols appear exactly as typed.

**Related:** ARCH-002

### ARCH-013 · approved · source: architecture:technology_decisions:backend

Backend: FastAPI 0.115, chosen over Django and Flask.

- Alternatives considered: Django, Flask.
- Rationale: automatic request validation gives per-field errors for forms.
- Dependency injection gives one place to resolve the session user and scope every query to it.
- It runs as one Docker container on the VM.

**Related:** ARCH-003

### ARCH-014 · approved · source: architecture:technology_decisions:database

Database: PostgreSQL 16, chosen over MySQL.

- Alternative considered: MySQL.
- Rationale: relational users and notes with cascading deletion for account removal.
- Case-insensitive search and ordering by last edited are built in, so no separate search service is needed.
- Cloud SQL provides encryption at rest and backups.

**Related:** ARCH-004, ARCH-009

### ARCH-015 · approved · source: architecture:technology_decisions:cloud

Cloud: Google Cloud, chosen over AWS and Azure. It is the project's platform.

- Alternatives considered: AWS, Azure.
- Rationale: the project's platform. It provides Cloud SQL for the database, a Compute Engine VM for the API container, Firebase Hosting for the website, Secret Manager for settings and Artifact Registry for images.
- All encrypt data in transit and at rest by default.
- The $500 budget is ample.

**Related:** ARCH-011
<!-- sdlc:auto:end narrative -->

<!-- sdlc:auto:start building-blocks -->
## Building Block View

| ID | Name | Technology | Responsibility | Depends on |
|---|---|---|---|---|
| web_app | Notepad web app | React 19 | Responsive screens for sign-up, sign-in, notes list, search, editor with autosave status, delete-note and delete-account confirmations, connection-needed messages, and the sensitive-data notice (sign-up screen and signed-in footer). Holds the session token and sends it as a Bearer header. Reads the API base URL from VITE_API_BASE_URL. | api |
| api | Notepad API | FastAPI 0.115 | Handles sign-up, sign-in and sign-out. Validates sessions on every notes call, with an idle timeout and revocation. Does note CRUD, list and search scoped to the signed-in user. Deletes accounts with all their data. Validates input, hashes passwords, applies CORS for the frontend origin only, and returns clear success and error responses. | database |
| database | Notes database | PostgreSQL 16 | Durable storage for users, sessions and notes. Enforces unique emails and cascading deletion. Serves list and search queries. Encrypted at rest by Cloud SQL. | — |

```mermaid
graph TD
  c_web_app["Notepad web app"]
  c_api["Notepad API"]
  c_database["Notes database"]
  c_web_app --> c_api
  c_api --> c_database
```
<!-- sdlc:auto:end building-blocks -->

<!-- sdlc:auto:start runtime -->
## Runtime View

### Sign-in and session validation

The user signs in with email and password and gets an opaque session token in the response body. The frontend sends it as a Bearer header. Each protected request looks up the SHA-256 hash of the token, rejects revoked or idle-expired sessions, and slides the last-seen time. Failures return one generic message so the response does not reveal which detail was wrong.

- **Components:** web_app, api, database
- **Modules:** api/auth/router, api/auth/passwords, api/auth/sessions, api/deps
- **Key functions:** login(email, password), verify_password(plain, hash), create_session(user_id), get_current_user(authorization_header), revoke_session(token)

```mermaid
sequenceDiagram
  participant U as Browser
  participant A as API
  participant D as PostgreSQL
  U->>A: POST /auth/login (email, password)
  A->>D: select user by lower(email)
  D-->>A: user row or none
  A->>A: verify argon2 hash (dummy verify if no user)
  A->>D: insert session (sha256 token hash, expires)
  A-->>U: 200 token, user
  U->>A: GET /notes with Authorization Bearer token
  A->>D: find session by token hash, check idle expiry and revoked
  D-->>A: session and user
  A->>D: update last_seen_at
  A-->>U: 200 notes
  U->>A: POST /auth/logout
  A->>D: set revoked_at
  A-->>U: 204
```

### Autosave of a note

While typing, the editor waits for a short pause and then saves. The first save of a new note creates it. Later saves update title and body and bump updated_at. The UI shows Saving, Saved or Not saved. On a network error or a 401 it keeps the typed text and shows that the latest changes are not saved. An empty title is stored as an empty string and shown as Untitled.

- **Components:** web_app, api, database
- **Modules:** web/editor/useAutosave, api/notes/router, api/notes/service
- **Key functions:** useAutosave(noteId, title, body), create_note(user, payload), update_note(user, note_id, payload)

```mermaid
sequenceDiagram
  participant E as Editor
  participant A as API
  participant D as PostgreSQL
  E->>E: user stops typing, debounce timer fires
  alt note not yet created
    E->>A: POST /notes (title, body)
    A->>D: insert note with user_id from session
    A-->>E: 201 note id, updated_at
  else existing note
    E->>A: PUT /notes/id (title, body)
    A->>D: update where id and user_id match
    A-->>E: 200 note, updated_at
  end
  E->>E: show Saved
  Note over E,A: on network error or 401, keep text and show Not saved
```

### List and search own notes

List and search run one query filtered by the session user's id, ordered by updated_at descending. Search adds a case-insensitive match on title or body, with LIKE wildcards in the input escaped. Notes of other users cannot appear. Reading, editing or deleting another user's note id returns 404.

- **Components:** web_app, api, database
- **Modules:** api/notes/router, api/notes/service, web/notes/NotesList
- **Key functions:** list_notes(user, q), escape_like(q), get_note_owned(user, note_id)

```mermaid
sequenceDiagram
  participant U as Browser
  participant A as API
  participant D as PostgreSQL
  U->>A: GET /notes?q=term (Bearer token)
  A->>A: resolve user from session
  A->>D: select from notes where user_id = me and (title ILIKE term or body ILIKE term) order by updated_at desc
  D-->>A: rows
  A-->>U: 200 list (empty list shows nothing found)
```

### Account deletion

After the user confirms in the UI, the API deletes the user row in one transaction. Foreign keys with ON DELETE CASCADE remove all sessions and notes. Any old token then fails validation. The frontend clears its token.

- **Components:** web_app, api, database
- **Modules:** api/account/router, api/account/service
- **Key functions:** delete_account(user)

```mermaid
sequenceDiagram
  participant U as Browser
  participant A as API
  participant D as PostgreSQL
  U->>U: user confirms deletion dialog
  U->>A: DELETE /account (Bearer token)
  A->>D: delete user row, cascade to sessions and notes
  D-->>A: committed
  A-->>U: 204
  U->>U: clear token and go to sign-up
  U->>A: any call with the old token
  A-->>U: 401
```
<!-- sdlc:auto:end runtime -->

<!-- sdlc:auto:start deployment-view -->
## Deployment View

| Name | Service | Runtime | Scaling | Environment |
|---|---|---|---|---|
| Web frontend | Firebase Hosting | Static React 19 build served over HTTPS, with API URL set through VITE_API_BASE_URL | Managed CDN | dev |
| API server | Compute Engine VM | One Docker container running FastAPI 0.115 with Uvicorn, behind a TLS-terminating reverse proxy on the VM that redirects HTTP to HTTPS | Single small VM, enough for a few thousand users | dev |
| Database | Cloud SQL for PostgreSQL | PostgreSQL 16, encryption at rest (default), SSL required, automated backups | Smallest shared-core tier, resize as needed | dev |
| Image registry | Artifact Registry | Stores the API Docker image | Managed | dev |
| Secrets and settings | Secret Manager | Holds DATABASE_URL and other secrets, read by the VM's service account | Managed | dev |
| CI/CD | GitHub Actions with Workload Identity Federation | Builds and pushes the image, deploys the API to the VM and the frontend to Firebase Hosting, with no long-lived keys | n/a | dev |

| Source | Target | Protocol |
|---|---|---|
| Web frontend | API server | HTTPS (cross-origin, Bearer token) |
| API server | Database | PostgreSQL over TLS |
| CI/CD | Image registry | HTTPS |
| API server | Image registry | HTTPS (image pull on deploy) |

```mermaid
graph LR
  n_Web_frontend["Web frontend<br/>Firebase Hosting"]
  n_API_server["API server<br/>Compute Engine VM"]
  n_Database["Database<br/>Cloud SQL for PostgreSQL"]
  n_Image_registry["Image registry<br/>Artifact Registry"]
  n_Secrets_and_settings["Secrets and settings<br/>Secret Manager"]
  n_CI_CD["CI/CD<br/>GitHub Actions with Workload Identity Federation"]
  n_Web_frontend -->|"HTTPS (cross-origin, Bearer token)"| n_API_server
  n_API_server -->|"PostgreSQL over TLS"| n_Database
  n_CI_CD -->|"HTTPS"| n_Image_registry
  n_API_server -->|"HTTPS (image pull on deploy)"| n_Image_registry
```
<!-- sdlc:auto:end deployment-view -->

<!-- sdlc:auto:start decisions -->
## Architecture Decisions

| Layer | Choice | ADR |
|---|---|---|
| Frontend | React 19 | [ADR-0001](adr/frontend.md) |
| Backend | FastAPI 0.115 | [ADR-0002](adr/backend.md) |
| Database | PostgreSQL 16 | [ADR-0003](adr/database.md) |
| Cloud | Google Cloud | [ADR-0004](adr/cloud.md) |
<!-- sdlc:auto:end decisions -->

<!-- sdlc:auto:start links -->
## Related Documents

- [Data Model](data-model.md)
- [API Specification](api/openapi.yaml)
- [Architecture Decision Records](adr/README.md)
<!-- sdlc:auto:end links -->
