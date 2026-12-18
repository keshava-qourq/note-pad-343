# Traceability Matrix

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start legend -->
Built from recorded links, not written by a model: requirement key → plan item (`source_stable_key`) → development ticket (`stable_key`) → the ticket's test steps → the last live deployment that started after the work finished. **AC tests** counts the story's acceptance criteria that have a test case, and those whose test cases all passed in the latest finished E2E run. **Tests** counts the tests written for the story, and **Result** how many last passed, how many failed and when, as of this page's generation; the Documentation tab shows them live.
<!-- sdlc:auto:end legend -->

<!-- sdlc:auto:start matrix -->
| Requirement | Epic | Title | Plan items | Sprint | Design | Code | Commits | Ticket | Test step | Tests | Result | AC tests | Deployed |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| US-001 | EPIC-001 | Sign up with email and password | US-001 | 1 | POST /auth/signup, api, database, sessions, users, web_app | — | — | not started | not run | 0 | No tests | 0/4 tested · 0/4 passing | — |
| US-002 | EPIC-001 | Sign in and sign out | US-002 | 1 | GET /auth/me, POST /auth/login, POST /auth/logout, api, database, sessions, users, web_app | — | — | not started | not run | 0 | No tests | 0/4 tested · 0/4 passing | — |
| US-003 | EPIC-001 | Delete my account | US-003 | 1 | DELETE /account, api, database, notes, sessions, users, web_app | — | — | not started | not run | 0 | No tests | 0/3 tested · 0/3 passing | — |
| US-004 | EPIC-002 | Create a note | US-004 | 2 | POST /notes, api, database, notes, web_app | — | — | not started | not run | 0 | No tests | 0/3 tested · 0/3 passing | — |
| US-005 | EPIC-002 | Edit a note | US-005 | 2 | GET /notes/{id}, PUT /notes/{id}, api, database, notes, web_app | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-006 | EPIC-002 | Autosave while typing | US-006 | 2 | PUT /notes/{id}, api, notes, web_app | — | — | not started | not run | 0 | No tests | 0/3 tested · 0/3 passing | — |
| US-007 | EPIC-002 | Delete a note | US-007 | 2 | DELETE /notes/{id}, api, database, notes, web_app | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-008 | EPIC-003 | List notes by last edited | US-008 | 3 | GET /notes, api, database, notes, web_app | — | — | not started | not run | 0 | No tests | 0/3 tested · 0/3 passing | — |
| US-009 | EPIC-003 | Search my notes | US-009 | 3 | GET /notes, api, database, notes, web_app | — | — | not started | not run | 0 | No tests | 0/4 tested · 0/4 passing | — |
| US-010 | EPIC-004 | Notes are private to their owner | US-010 | 4 | DELETE /notes/{id}, GET /notes, GET /notes/{id}, PUT /notes/{id}, api, database, notes, users | — | — | not started | not run | 0 | No tests | 0/3 tested · 0/3 passing | — |
| US-011 | EPIC-004 | Notes and credentials are protected in transit and at rest | US-011 | 4 | api, database, web_app | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-012 | EPIC-004 | Notice against storing sensitive utility or customer data | US-012 | 3 | web_app | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-013 | EPIC-005 | Notes sync across devices | US-013 | 4 | GET /notes, api, notes, web_app | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-014 | EPIC-005 | Responsive layout for desktop and mobile browsers | US-014 | 4 | web_app | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-015 | EPIC-005 | Connection required, with no offline mode | US-015 | 3 | web_app | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-016 | EPIC-006 | Web API behind the notepad screens | US-016 | 1 | GET /auth/me, GET /health, api, database, sessions, users, web_app | — | — | not started | not run | 0 | No tests | 0/3 tested · 0/3 passing | — |
| US-017 | EPIC-006 | Notes kept in PostgreSQL 16 on Google Cloud | US-017 | 1 | api, database, notes, sessions, users, web_app | — | — | not started | not run | 0 | No tests | 0/3 tested · 0/3 passing | — |
| US-018 | EPIC-006 | Free to use with no billing | US-018 | 4 | web_app | — | — | not started | not run | 0 | No tests | 0/1 tested · 0/1 passing | — |
| US-019 | EPIC-007 | Setup and usage documentation | US-019 | 3 | — | — | — | not started | not run | 0 | No tests | 0/3 tested · 0/3 passing | — |
| US-020 | EPIC-008 | Assumptions and exclusions are recorded | US-020 | 4 | — | — | — | not started | not run | 0 | No tests | 0/3 tested · 0/3 passing | — |
<!-- sdlc:auto:end matrix -->
