# Sprint Plan

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start sprints -->
## Sprint 1: Sprint 1

EPIC-006 Platform, hosting and cost + EPIC-001 Accounts and sign-in

Capacity: 30 points · Committed: 23

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-017 | Story | Notes kept in PostgreSQL 16 on Google Cloud | 5 | devops-agent | — |
| US-016 | Story | Web API behind the notepad screens | 5 | backend-agent | US-017 |
| US-001 | Story | Sign up with email and password | 5 | backend-agent | US-016 |
| US-002 | Story | Sign in and sign out | 5 | backend-agent | US-001 |
| US-003 | Story | Delete my account | 3 | backend-agent | US-002 |

## Sprint 2: Sprint 2

EPIC-002 Creating and editing notes

Capacity: 30 points · Committed: 13

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-004 | Story | Create a note | 3 | backend-agent | US-002 |
| US-005 | Story | Edit a note | 3 | backend-agent | US-004 |
| US-006 | Story | Autosave while typing | 5 | frontend-agent | US-005 |
| US-007 | Story | Delete a note | 2 | backend-agent | US-004 |

## Sprint 3: Sprint 3

EPIC-003 Finding notes + EPIC-004 Privacy, protection and notices + EPIC-005 Devices and availability + EPIC-007 Documentation

Capacity: 30 points · Committed: 16

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-008 | Story | List notes by last edited | 3 | backend-agent | US-004 |
| US-009 | Story | Search my notes | 5 | backend-agent | US-008 |
| US-012 | Story | Notice against storing sensitive utility or customer data | 2 | frontend-agent | US-001 |
| US-015 | Story | Connection required, with no offline mode | 3 | frontend-agent | US-006 |
| US-019 | Story | Setup and usage documentation | 3 | devops-agent | US-003, US-009, US-012, US-017 |

## Sprint 4: Sprint 4

Non-functional requirements and validation

Capacity: 30 points · Committed: 15

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-010 | Story | Notes are private to their owner | 3 | security-agent | US-005, US-007, US-008 |
| US-011 | Story | Notes and credentials are protected in transit and at rest | 3 | devops-agent | US-017 |
| US-013 | Story | Notes sync across devices | 2 | qa-agent | US-005, US-007, US-008 |
| US-014 | Story | Responsive layout for desktop and mobile browsers | 5 | frontend-agent | US-003, US-006, US-007, US-009 |
| US-020 | Story | Assumptions and exclusions are recorded | 1 | qa-agent | — |
| US-018 | Story | Free to use with no billing | 1 | qa-agent | US-001 |

## Unscheduled

_Nothing unscheduled._
<!-- sdlc:auto:end sprints -->
