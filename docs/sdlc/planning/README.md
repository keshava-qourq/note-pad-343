# Planning

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
### PLAN-EPIC-001 · approved · source: planning:EPIC-001

Covers sign-up, sign-in/sign-out and account deletion so each user has a private, secured account for their own notes.

- Epic: Accounts and sign-in (EPIC-001)
- Stories: US-001, US-002, US-003
- Story points: 13 (5 + 5 + 3)
- Roles: backend-agent for all three stories
- Scheduled in Sprint 1 (per sprint goal)

**Related:** US-001, US-002, US-003

### PLAN-EPIC-002 · approved · source: planning:EPIC-002

Covers creating, editing, autosaving and deleting plain-text notes.

- Epic: Creating and editing notes (EPIC-002)
- Stories: US-004, US-005, US-006, US-007
- Story points: 13 (3 + 3 + 5 + 2)
- Roles: backend-agent for US-004, US-005, US-007; frontend-agent for US-006
- Scheduled in Sprint 2 (per sprint goal)

**Related:** US-004, US-005, US-006, US-007

### PLAN-EPIC-003 · approved · source: planning:EPIC-003

Covers listing notes by last edited and searching across the user's own notes so they can be found quickly.

- Epic: Finding notes (EPIC-003)
- Stories: US-008, US-009
- Story points: 8 (3 + 5)
- Roles: backend-agent for both stories
- Scheduled in Sprint 3 (per sprint goal)

**Related:** US-008, US-009

### PLAN-EPIC-004 · approved · source: planning:EPIC-004

Covers per-owner note privacy, encryption in transit and at rest, and a notice against storing sensitive utility or customer data.

- Epic: Privacy, protection and notices (EPIC-004)
- Stories: US-010, US-011, US-012
- Story points: 8 (3 + 3 + 2)
- Roles: security-agent for US-010; devops-agent for US-011; frontend-agent for US-012
- Scheduled in Sprint 3 (per sprint goal)

**Related:** US-010, US-011, US-012

### PLAN-EPIC-005 · approved · source: planning:EPIC-005

Covers cross-device availability of notes, a responsive layout for desktop and mobile browsers, and clear handling of lost connections (no offline mode).

- Epic: Devices and availability (EPIC-005)
- Stories: US-013, US-014, US-015
- Story points: 10 (2 + 5 + 3)
- Roles: qa-agent for US-013; frontend-agent for US-014 and US-015
- Scheduled in Sprint 3 (per sprint goal)

**Related:** US-013, US-014, US-015

### PLAN-EPIC-006 · approved · source: planning:EPIC-006

Covers the platform foundation: a web API behind the screens, PostgreSQL 16 storage on Google Cloud, and a free-to-use app with no billing.

- Epic: Platform, hosting and cost (EPIC-006)
- Stories: US-016, US-017, US-018
- Story points: 11 (5 + 5 + 1)
- Roles: backend-agent for US-016; devops-agent for US-017; qa-agent for US-018
- Scheduled in Sprint 1 (per sprint goal)

**Related:** US-016, US-017, US-018

### PLAN-EPIC-007 · approved · source: planning:EPIC-007

Covers basic written setup and usage documentation for the notepad.

- Epic: Documentation (EPIC-007)
- Stories: US-019
- Story points: 3
- Roles: devops-agent
- Scheduled in Sprint 3 (per sprint goal)

**Related:** US-019

### PLAN-EPIC-008 · approved · source: planning:EPIC-008

Records the confirmed assumptions and exclusions for this version so scope stays small and the app is not mistaken for a utility system.

- Epic: Assumptions and exclusions for this version (EPIC-008)
- Stories: US-020
- Story points: 1
- Roles: qa-agent
- Sprint: not named in any sprint goal in the approved plan, so no sprint is recorded for this epic.

**Related:** US-020

### PLAN-SPRINT-1 · approved · source: plan:SPRINT-1

Sprint 1 targets the platform, hosting and cost epic together with accounts and sign-in. Capacity is 30 points.

- Plan: approved, version 1
- Goal: EPIC-006 Platform, hosting and cost + EPIC-001 Accounts and sign-in
- Capacity: 30
- Stories implied by the goal: US-016, US-017, US-018, US-001, US-002, US-003 (24 points in total)
- Note: the plan does not list sprint-to-story assignments explicitly; they are derived from the goal.

**Related:** EPIC-006, EPIC-001, US-016, US-017, US-018, US-001, US-002, US-003

### PLAN-SPRINT-2 · approved · source: plan:SPRINT-2

Sprint 2 targets creating and editing notes. Capacity is 30 points.

- Plan: approved, version 1
- Goal: EPIC-002 Creating and editing notes
- Capacity: 30
- Stories implied by the goal: US-004, US-005, US-006, US-007 (13 points in total)
- Note: the plan does not list sprint-to-story assignments explicitly; they are derived from the goal.

**Related:** EPIC-002, US-004, US-005, US-006, US-007

### PLAN-SPRINT-3 · approved · source: plan:SPRINT-3

Sprint 3 combines four epics: finding notes, privacy and notices, devices and availability, and documentation. Capacity is 30 points.

- Plan: approved, version 1
- Goal: EPIC-003 Finding notes + EPIC-004 Privacy, protection and notices + EPIC-005 Devices and availability + EPIC-007 Documentation
- Capacity: 30
- Stories implied by the goal: US-008, US-009, US-010, US-011, US-012, US-013, US-014, US-015, US-019 (29 points in total, close to capacity)
- Note: the plan does not list sprint-to-story assignments explicitly; they are derived from the goal.

**Related:** EPIC-003, EPIC-004, EPIC-005, EPIC-007, US-008, US-009, US-010, US-011, US-012, US-013, US-014, US-015, US-019

### PLAN-SPRINT-4 · approved · source: plan:SPRINT-4

Sprint 4 is focused on non-functional requirements and validation. Capacity is 30 points.

- Plan: approved, version 1
- Goal: Non-functional requirements and validation
- Capacity: 30
- The goal names no epics and the plan attaches no story items to this sprint.
- EPIC-008 / US-020 (1 point) is not named in any sprint goal, so its sprint is not recorded.
<!-- sdlc:auto:end narrative -->
