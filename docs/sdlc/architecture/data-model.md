# Data Model

<!-- sdlc:auto:start entities -->
### users

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| id | uuid | True | — | False |
| email | text (stored lower-cased, unique) | False | — | False |
| password_hash | text (argon2id) | False | — | False |
| created_at | timestamptz | False | — | False |

### sessions

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| id | uuid | True | — | False |
| user_id | uuid (ON DELETE CASCADE, indexed) | False | users.id | False |
| token_hash | text (sha256 hex, unique) | False | — | False |
| created_at | timestamptz | False | — | False |
| last_seen_at | timestamptz | False | — | False |
| revoked_at | timestamptz | False | — | True |

### notes

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| id | uuid | True | — | False |
| user_id | uuid (ON DELETE CASCADE, index on user_id, updated_at desc) | False | users.id | False |
| title | text (default empty string) | False | — | False |
| body | text (default empty string) | False | — | False |
| created_at | timestamptz | False | — | False |
| updated_at | timestamptz | False | — | False |
<!-- sdlc:auto:end entities -->

<!-- sdlc:auto:start relationships -->
| Source | Target | Type |
|---|---|---|
| users | sessions | one-to-many |
| users | notes | one-to-many |
<!-- sdlc:auto:end relationships -->

<!-- sdlc:auto:start er-diagram -->
```mermaid
erDiagram
  users {
    uuid id PK
    text__stored_lower_cased__unique_ email
    text__argon2id_ password_hash
    timestamptz created_at
  }
  sessions {
    uuid id PK
    uuid__ON_DELETE_CASCADE__indexed_ user_id FK
    text__sha256_hex__unique_ token_hash
    timestamptz created_at
    timestamptz last_seen_at
    timestamptz revoked_at
  }
  notes {
    uuid id PK
    uuid__ON_DELETE_CASCADE__index_on_user_id__updated_at_desc_ user_id FK
    text__default_empty_string_ title
    text__default_empty_string_ body
    timestamptz created_at
    timestamptz updated_at
  }
  users ||--o{ sessions : "one-to-many"
  users ||--o{ notes : "one-to-many"
```
<!-- sdlc:auto:end er-diagram -->
