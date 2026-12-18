# Product Requirements

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
## Summary

### REQ-STACK · approved · source: requirements:technology-stack

The product owner approved a fixed technology stack. Design must use exactly these technologies with no substitutions.

- Backend: FastAPI 0.115. Handles sign-up and sign-in, create/edit/delete/list/search of a user's own notes, and each autosave. Platform default. Automatic input checking helps keep users limited to their own notes. A few thousand users is within its range.
- Frontend: React 19. Covers the note list, search box, editor and autosave in a responsive browser app on desktop and phone. Platform default. Native apps and offline mode are excluded.
- Database: PostgreSQL 16. Notes belong to users and have a title, body and last-edited time. Built-in text search is enough for a few thousand users' notes, so no separate search product. Supports encryption at rest and deleting an account together with all its notes.
- Cloud: Google Cloud. The project's platform. Data is encrypted in transit and at rest by default. The stated $500 budget is described as ample for a free app of this size.

**Related:** REQ-SVC

### REQ-SVC · approved · source: requirements:technology-stack

The approved platform uses managed Google Cloud services to host the database and run the web app and API.

- Cloud SQL: managed PostgreSQL database.
- Cloud Run: runs the web app and API without managing servers.
- Both scale down to very little at the expected small size.
- Encrypted in transit and at rest by default, supporting the basic data-protection goal.
- No other external services are named in the input. Password reset is excluded because it would need an email provider and an API key (see NFR-009).

**Related:** REQ-STACK, NFR-006, NFR-011

### REQ-SCOPE · approved · source: requirements:scope

Lightweight delivery of a private, free, plain-text web notepad. Native apps, offline use and all utility-system integrations are out of scope.

Delivery scope: lightweight. Requirements version: 1.

In scope:
- Email and password sign-up and sign-in
- Private notes visible only to their owner
- Create notes with a title and plain-text body; edit; delete
- Autosave while typing
- Notes list sorted by last edited; search across notes
- Notes stored on the server and synced across devices
- Responsive layout for desktop and mobile browsers
- Notice against storing sensitive utility or customer data
- Account deletion
- Web API behind the notepad screens
- Basic setup and usage documentation
- Notes encrypted in transit and at rest
- Notes kept in PostgreSQL 16 on Google Cloud

Constraints and stated exclusions:
- No offline mode; notes need a connection
- Free to use; no payments or billing
- Plain text only: no rich text, tags, attachments or sharing
- Energy-sector regulations treated as not applicable

Out of scope (do not design or build):
- Native mobile app and offline field use
- Integration with meter data, billing, GIS, asset-management or SCADA systems
- Outage notifications or regulatory reports

**Related:** NFR-008, NFR-009, NFR-010

### REQ-FR-ACCOUNTS · approved · source: requirements:feature:Sign-in & accounts

Users sign up, sign in and out with email and password, and see a notice that the app is not for sensitive utility data.

- Sign up with email: a new visitor creates an account with email and password, is signed in and taken to an empty notes list. Duplicate emails, invalid emails and short passwords are rejected with a clear message.
- Sign in and sign out: a registered user signs in with email and password to see their notes, and can sign out to end the session. Sessions also expire after a period of inactivity.
- Sensitive data notice: the sign-up screen and signed-in screens show a notice that the app is for personal notes and not for sensitive utility or customer data.

**Related:** NFR-001, NFR-002, NFR-003, NFR-007

### REQ-FR-WRITING · approved · source: requirements:feature:Writing notes

Signed-in users create, edit, autosave and delete plain-text notes.

- Create a note: a signed-in user creates a note with a title and plain-text body. A note with no title is saved as Untitled.
- Edit a note: a user opens a note, changes the title or body, and saves. The last-edited time is updated and the changes show on any device.
- Autosave while typing: changes are saved automatically shortly after the user stops typing, and the screen shows whether the note is saved or not.
- Delete a note: a user deletes a note after confirming, and it is permanently removed. Cancelling keeps the note.

**Related:** NFR-014, NFR-018

### REQ-FR-FINDING · approved · source: requirements:feature:Finding notes

Users see their notes newest-edited first and can search titles and bodies.

- Notes list by last edited: the list shows the user's notes with the most recently edited first, each with its title, and an invitation to create a first note when empty.
- Search notes: a user searches the titles and bodies of their own notes in any letter case, sees matches in last-edited order, sees a message when nothing is found, and can clear the search.

**Related:** NFR-012, NFR-015

### REQ-FR-PRIVACY · approved · source: requirements:feature:Privacy & protection

Each user can reach only their own notes, and notes are kept on the server so they sync across devices.

- Private notes: each user can only see, open, change or delete their own notes. Anyone not signed in is sent to sign in.
- Sync across devices: notes are kept on the server, so notes saved or deleted on one device appear correctly on any other device the user signs in on.

**Related:** NFR-004, NFR-006

### REQ-FR-DEVICES · approved · source: requirements:feature:Devices & connection

The app works in desktop and phone browsers and clearly says when a connection is needed.

- Connection-needed messages: when the connection is lost, the app says a connection is needed and does not claim changes were saved. Actions work again once the connection returns.
- Desktop and mobile layout: all functions work in desktop and phone browsers, with no horizontal scrolling or overlapping controls on small screens.

**Related:** NFR-010, NFR-016

### REQ-FR-SETTINGS · approved · source: requirements:feature:Account settings

Users can delete their account and all notes, and the app never asks for payment.

- Delete my account: a signed-in user can delete their account and all notes after confirming. They are signed out and the old credentials and sessions stop working.
- Free to use: the app never asks for payment details, shows prices or sends users to a billing screen.

**Related:** NFR-005

### REQ-FR-BACKEND · approved · source: requirements:feature:Behind the scenes

A web API, durable PostgreSQL storage and written guides sit behind the notepad screens.

- Notes web API: handles accounts and notes for the signed-in user only, and rejects requests without a valid session.
- Notes stored in PostgreSQL: accounts and notes are stored in a PostgreSQL 16 database on Google Cloud and remain after restarts or redeployments.
- Setup and usage guides: explain how to set up the database and app, and how to sign up, write, search and delete notes, use autosave and delete an account. They also cover the sensitive data notice.

**Related:** NFR-011, NFR-019, NFR-020

### NFR-001 · approved · source: requirements:NFR-001

Security: passwords are stored only in hashed form.

Account passwords are stored only in hashed form and never as readable text, so inspecting stored account data does not reveal any password.

**Related:** REQ-FR-ACCOUNTS

### NFR-002 · approved · source: requirements:NFR-002

Security: sessions expire after inactivity and can be ended.

- A signed-in session expires after a configured period of inactivity.
- Signing out or deleting the account ends the session.
- Requests made with an ended session are rejected until the user signs in again.

**Related:** REQ-FR-ACCOUNTS, REQ-FR-SETTINGS

### NFR-003 · approved · source: requirements:NFR-003

Security: failed sign-in does not reveal which detail was wrong.

When sign-in fails, the message does not reveal whether the email or the password was wrong, so people cannot discover which emails have accounts through sign-in.

**Related:** REQ-FR-ACCOUNTS

### NFR-004 · approved · source: requirements:NFR-004

Privacy: notes are visible only to their owner.

- Every list, search, read, edit and delete returns or changes only the signed-in user's own notes.
- Requests for another user's note, including by guessed identifier, are refused and reveal no content.
- Requests without a valid session are refused and reveal no content.

**Related:** REQ-FR-PRIVACY, REQ-FR-BACKEND

### NFR-005 · approved · source: requirements:NFR-005

Privacy: account deletion removes all personal data.

- On confirmed deletion, the account and all of its notes are permanently removed.
- Old credentials and sessions no longer give access to anything.

**Related:** REQ-FR-SETTINGS

### NFR-006 · approved · source: requirements:NFR-006

Security: connections are encrypted and the database is encrypted at rest.

- Connections to the web pages and the API must be encrypted.
- Plain unencrypted requests are refused or redirected to an encrypted connection.
- The database holding notes and accounts must have encryption at rest enabled.

**Related:** REQ-SVC, REQ-FR-PRIVACY

### NFR-007 · approved · source: requirements:NFR-007

Compliance: users are told not to store sensitive utility or customer data.

- The app tells users, on the sign-up screen and from a visible place while signed in, that it is for personal notes only.
- Sensitive utility or customer data such as meter, billing or grid information must not be stored in it.

Energy & Utilities trace (for a human to confirm, not legal advice): Customer consumption, billing and grid topology data are the sensitive categories for this industry. The notice is the control that keeps such data out of the app.

**Related:** REQ-FR-ACCOUNTS, NFR-008

### NFR-008 · approved · source: requirements:NFR-008

Accepted risk: energy-sector regulations are treated as not applicable. The product owner is to confirm this.

- NERC CIP, NIS2, IEC 62443/61850 and consumption-data rules: treated as not applicable because the app is personal and holds no utility, meter, billing or grid data.
- Recorded for the product owner to confirm. This is not legal advice.
- Region is unspecified.
- Data protection is at a basic good-practice level.

Questions for a human to confirm:
- Will anyone use this app for work, utility or customer information despite the notice?
- Does the unspecified region bring any data-protection law into scope?

**Related:** REQ-SCOPE, NFR-007

### NFR-009 · approved · source: requirements:NFR-009

Accepted risk: no password reset in this version.

- Password reset is left out because it would need an email provider and an API key.
- A user who forgets their password cannot recover the account.
- Adding reset would be a separate decision.

**Related:** REQ-FR-ACCOUNTS, REQ-SVC

### NFR-010 · approved · source: requirements:NFR-010

Accepted risk: notes need a connection and there is no offline use.

- A connection is needed to load, save, search or delete notes.
- When the connection is lost, the app clearly says so and never claims changes were saved.
- Offline use is deliberately not supported.

**Related:** REQ-FR-DEVICES, NFR-014

### NFR-011 · approved · source: requirements:NFR-011

Availability: notes and accounts survive restarts and redeployments.

Saved notes and accounts are kept durably in the PostgreSQL 16 database on Google Cloud and remain present after the app is restarted or redeployed.

**Related:** REQ-FR-BACKEND, REQ-SVC

### NFR-012 · approved · source: requirements:NFR-012

Performance: listing and searching feel instant at small scale.

With a few thousand users each holding a modest number of notes, listing and searching notes returns results without noticeable delay.

**Related:** REQ-FR-FINDING, NFR-013

### NFR-013 · approved · source: requirements:NFR-013

Scalability: sized for a handful to a few thousand users.

- Target: a handful to a few thousand users.
- No fixed deadline.
- Larger, enterprise-grade scale is not required.

**Related:** NFR-012

### NFR-014 · approved · source: requirements:NFR-014

Usability: autosave status is always clear.

- While editing, the screen shows whether the note is saved.
- If an autosave fails because of a lost connection or an expired session, it clearly shows the latest changes are not saved.
- The typed text stays on screen so the user can retry.

**Related:** REQ-FR-WRITING, NFR-010

### NFR-015 · approved · source: requirements:NFR-015

Usability: clear messages for forms, empty and no-result states.

- Forms show which field needs correcting.
- The empty list invites the user to create a first note.
- A search with no matches says nothing was found.

**Related:** REQ-FR-FINDING, REQ-FR-ACCOUNTS

### NFR-016 · approved · source: requirements:NFR-016

Compatibility: works in current desktop and mobile browsers.

All functions work in a current desktop browser and in a current mobile browser on a phone-sized screen, without horizontal scrolling or overlapping controls.

**Related:** REQ-FR-DEVICES

### NFR-017 · approved · source: requirements:NFR-017

Compatibility: web pages and API may be on different web addresses.

Sign-in and all note functions must work when the web pages and the API are served from different web addresses.

**Related:** REQ-FR-BACKEND

### NFR-018 · approved · source: requirements:NFR-018

Compatibility: notes are shown exactly as typed.

Note titles and bodies are plain text, stored and shown exactly as typed, with no formatting applied to symbols such as asterisks or angle brackets.

**Related:** REQ-FR-WRITING

### NFR-019 · approved · source: requirements:NFR-019

Maintainability: guides use placeholders for secrets and must be enough to get started.

- Setup and usage guides show any password, key or connection string only as an angle-bracket placeholder, such as <database-password>. Never a real or example value.
- The guides must be enough to set up the database, start the app and reach the sign-up screen.

**Related:** REQ-FR-BACKEND

### NFR-020 · approved · source: requirements:NFR-020

Maintainability: screens are kept separate from data handling by a web API.

Accounts and notes are handled on the server through a web API that gives clear success or error responses, kept separate from the screens.

**Related:** REQ-FR-BACKEND, REQ-STACK
<!-- sdlc:auto:end narrative -->

<!-- sdlc:auto:start summary -->
**Requirements version:** v1  
**Delivery scope:** lightweight  
**Approved:** 2026-12-18

**Capabilities in scope:** Email and password sign-up and sign-in, Private notes visible only to their owner, Create notes with a title and plain-text body, Edit notes, Delete notes, Autosave while typing, Notes list sorted by last edited, Search across notes, Notes stored on the server and synced across devices, Responsive layout for desktop and mobile browsers, Notice against storing sensitive utility or customer data, Account deletion, Web API behind the notepad screens, Basic setup and usage documentation, Notes encrypted in transit and at rest, No offline mode; notes need a connection, Free to use, with no payments or billing, Plain text only, with no rich text, tags, attachments or sharing, Energy-sector regulations treated as not applicable, Notes kept in PostgreSQL 16 on Google Cloud

**Approved technology stack:**

| Layer | Choice | Rationale |
|---|---|---|
| backend | FastAPI | The server does a few things: sign-up and sign-in, create, edit, delete, list and search of a user's own notes, and saving each autosave. FastAPI is the platform default and suits a small service like this. It checks incoming data automatically, which helps keep each user limited to their own notes. A few thousand users is well within what it handles. |
| cloud | Google Cloud | Google Cloud is the project's platform. It offers a managed PostgreSQL database (Cloud SQL) and a way to run the web app and API without managing servers (Cloud Run). Both scale down to very little at your small size. Data is encrypted in transit and at rest by default, which meets your basic data-protection goal. The $500 budget is ample for a free app of this size. |
| database | PostgreSQL | Notes belong to users and have a title, body and last-edited time. That is a good fit for a relational database, and sorting by last edited is simple. PostgreSQL's built-in text search is enough to search a few thousand users' notes, so no separate search product is needed. It also supports encryption at rest and deleting an account together with all its notes. |
| frontend | React | The notepad needs a list of notes, a search box, an editor and autosave, all in a browser that works on desktop and phone. React handles that kind of screen well and is the platform default. You excluded native apps and offline mode, so a responsive React web app covers everything you described. |
<!-- sdlc:auto:end summary -->

<!-- sdlc:auto:start epics -->
## EPIC-001: Accounts and sign-in

### US-001: Sign up with email and password

**Priority:** critical

> As a new visitor, I want to create an account with my email address and a password, so that I have a private place for my own notes.

| ID | Given | When | Then |
|---|---|---|---|
| AC-001 | I am on the sign-up screen and have no account | I submit a valid email address and an acceptable password | an account is created and I am signed in and taken to my empty notes list |
| AC-002 | an account already exists for an email address | someone tries to sign up with that same email address | no second account is created and a clear message says the email cannot be used |
| AC-003 | I am on the sign-up screen | I submit an invalid email address or a password that is too short | the account is not created and the form shows which field needs correcting |
| AC-004 | an account has been created | the stored account data is inspected | the password is stored only in hashed form and never as readable text |

### US-002: Sign in and sign out

**Priority:** critical

> As a registered user, I want to sign in and out of my account, so that only I can reach my notes, including on shared or public devices.

| ID | Given | When | Then |
|---|---|---|---|
| AC-005 | I have an account | I sign in with my correct email and password | I see my notes list |
| AC-006 | I have an account | I sign in with a wrong password or an unknown email | I am not signed in and the message does not reveal which of the two was wrong |
| AC-007 | I am signed in | I choose to sign out | my session ends and requests made with it are rejected until I sign in again |
| AC-008 | I am signed in and have been inactive for longer than the configured session lifetime | I try to open or save a note | the session has expired and I am asked to sign in again |

### US-003: Delete my account

**Priority:** high

> As a registered user, I want to delete my account and all my notes, so that my personal data is removed when I no longer want to use the app.

| ID | Given | When | Then |
|---|---|---|---|
| AC-009 | I am signed in | I choose to delete my account and confirm the action | my account and all my notes are permanently removed and I am signed out |
| AC-010 | I have asked to delete my account | I do not confirm | nothing is deleted |
| AC-011 | my account has been deleted | I or anyone else tries to sign in with its credentials or use an old session | access is refused and no notes can be retrieved |

## EPIC-002: Creating and editing notes

### US-004: Create a note

**Priority:** critical

> As a signed-in user, I want to create a note with a title and a plain-text body, so that I can capture personal information quickly.

| ID | Given | When | Then |
|---|---|---|---|
| AC-012 | I am signed in | I choose to create a new note, enter a title and body, and save | the note is stored and appears in my notes list |
| AC-013 | I am creating a note | I enter text containing formatting symbols such as asterisks or angle brackets | the text is stored and shown exactly as typed, with no formatting applied |
| AC-014 | I am creating a note | I leave the title empty and add body text | the note is still saved and shown in the list with a clear placeholder title such as Untitled |

### US-005: Edit a note

**Priority:** critical

> As a signed-in user, I want to change the title and body of an existing note, so that my notes stay up to date.

| ID | Given | When | Then |
|---|---|---|---|
| AC-015 | I have an existing note | I open it, change the title or body and save | the changes are stored and the note's last-edited time is updated |
| AC-016 | I have edited a note | I reopen it on this or another device | I see the updated content |

### US-006: Autosave while typing

**Priority:** high

> As a signed-in user, I want my changes to be saved automatically as I type, so that I do not lose work if I close the page or forget to save.

| ID | Given | When | Then |
|---|---|---|---|
| AC-017 | I am editing a note and the connection is working | I stop typing for a short moment | the changes are saved to the server without my pressing a button and the screen shows that the note is saved |
| AC-018 | I am editing a note | an autosave fails because the connection is lost or the session has expired | the screen clearly shows that the latest changes are not saved, and the text I typed stays on screen so I can retry |
| AC-019 | autosave has completed | I close and reopen the note | the saved text is present |

### US-007: Delete a note

**Priority:** high

> As a signed-in user, I want to delete a note I no longer need, so that my list stays tidy and unwanted content is removed.

| ID | Given | When | Then |
|---|---|---|---|
| AC-020 | I have an existing note | I choose delete and confirm | the note is permanently removed from the server and from my list |
| AC-021 | I choose delete on a note | I cancel at the confirmation | the note is kept unchanged |

## EPIC-003: Finding notes

### US-008: List notes by last edited

**Priority:** high

> As a signed-in user, I want to see my notes listed with the most recently edited first, so that I can get back to what I was working on.

| ID | Given | When | Then |
|---|---|---|---|
| AC-022 | I have several notes | I open the notes list | they are shown ordered by last-edited time, newest first, each with its title |
| AC-023 | I edit an older note | I return to the list | that note is now at the top |
| AC-024 | I have no notes | I open the notes list | I see an empty-state message inviting me to create my first note |

### US-009: Search my notes

**Priority:** high

> As a signed-in user, I want to search across the titles and bodies of my notes, so that I can find a note without scrolling.

| ID | Given | When | Then |
|---|---|---|---|
| AC-025 | I have notes containing a certain word | I search for that word, in any letter case | the list shows only my notes whose title or body contains it, in last-edited order |
| AC-026 | no note matches my search | I run the search | I see a message that nothing was found |
| AC-027 | another user has a note containing the search word | I run the search | that note never appears in my results |
| AC-028 | I have searched | I clear the search | the full list is shown again |

## EPIC-004: Privacy, protection and notices

### US-010: Notes are private to their owner

**Priority:** critical

> As a signed-in user, I want my notes to be visible only to me, so that my personal content stays confidential.

| ID | Given | When | Then |
|---|---|---|---|
| AC-029 | two users each have notes | one user lists, searches or opens notes | only that user's own notes are returned |
| AC-030 | I know or guess the address or identifier of another user's note | I try to read, edit or delete it | the request is refused and no content is revealed |
| AC-031 | I am not signed in | I try to reach any note or notes list | access is refused and I am directed to sign in |

### US-011: Notes and credentials are protected in transit and at rest

**Priority:** high

> As a signed-in user, I want my notes and account data to be encrypted in transit and at rest, so that they are protected at a basic good-practice level.

| ID | Given | When | Then |
|---|---|---|---|
| AC-032 | the app is deployed | I connect to the web pages or the API over plain, unencrypted HTTP | the connection is refused or redirected to an encrypted connection |
| AC-033 | the app is deployed | the storage settings of the database are reviewed | encryption at rest is enabled for the data holding notes and accounts |

### US-012: Notice against storing sensitive utility or customer data

**Priority:** medium

> As a user, I want to be told not to store sensitive utility or customer data in notes, so that I do not put regulated or operational information in a general-purpose personal notepad.

| ID | Given | When | Then |
|---|---|---|---|
| AC-034 | I am on the sign-up screen | the screen loads | a notice states that the app is for personal notes and that sensitive utility or customer data, such as meter, billing or grid information, must not be stored in it |
| AC-035 | I am signed in | I use the notes screens | the same notice is available from a visible place, such as the footer or a help link |

## EPIC-005: Devices and availability

### US-013: Notes sync across devices

**Priority:** high

> As a signed-in user, I want my notes to be stored on the server and available on any device I sign in on, so that I can continue on my phone or computer.

| ID | Given | When | Then |
|---|---|---|---|
| AC-036 | I saved a note on one device | I sign in on another device and open my notes list | the note appears with its latest saved content |
| AC-037 | I deleted a note on one device | I refresh the list on another device | the note no longer appears |

### US-014: Responsive layout for desktop and mobile browsers

**Priority:** high

> As a user, I want the app to be comfortable to use on both large and small screens, so that I can use it in a desktop or mobile web browser.

| ID | Given | When | Then |
|---|---|---|---|
| AC-038 | I open the app in a current desktop browser | I sign in and work with notes | all functions (sign up, sign in, create, edit, delete, list, search, delete account) are usable |
| AC-039 | I open the app in a current mobile browser on a phone-sized screen | I use any of the same functions | all of them are usable without horizontal scrolling or overlapping controls |

### US-015: Connection required, with no offline mode

**Priority:** medium

> As a user, I want to be told clearly when I have no connection, so that I understand why changes are not saved.

| ID | Given | When | Then |
|---|---|---|---|
| AC-040 | I am using the app and my device loses its connection | I try to load, save, search or delete notes | the app shows that a connection is needed and does not claim that changes were saved |
| AC-041 | the connection returns | I retry the action | it completes normally |

## EPIC-006: Platform, hosting and cost

### US-016: Web API behind the notepad screens

**Priority:** high

> As a developer of the notepad, I want the screens to use a web API for accounts and notes, so that data is handled server-side and kept separate from the screens.

| ID | Given | When | Then |
|---|---|---|---|
| AC-042 | the web API is running | a signed-in client calls it to create, read, update, delete, list or search notes | it performs the action for that user only and returns a clear success or error response |
| AC-043 | the web API is running | a request is sent without a valid session | it is rejected as unauthenticated and no note data is returned |
| AC-044 | the web pages and the API are served from different web addresses | I use the app in a browser | sign-in and all note functions still work |

### US-017: Notes kept in PostgreSQL 16 on Google Cloud

**Priority:** high

> As a owner of the notepad, I want accounts and notes stored in a PostgreSQL 16 database on Google Cloud, so that data is durable and the stack is standard and small-scale friendly.

| ID | Given | When | Then |
|---|---|---|---|
| AC-045 | the app is deployed | a note is saved | it is stored in a PostgreSQL 16 database hosted on Google Cloud |
| AC-046 | the app is restarted or redeployed | I sign in again | my previously saved notes are still present |
| AC-047 | a few thousand users each have a modest number of notes | they list and search notes | results are returned without noticeable delay |

### US-018: Free to use with no billing

**Priority:** low

> As a user, I want to use the app without paying, so that I can keep notes at no cost.

| ID | Given | When | Then |
|---|---|---|---|
| AC-048 | I use any part of the app | I sign up or use notes | I am never asked for payment details, shown prices or sent to a billing screen |

## EPIC-007: Documentation

### US-019: Setup and usage documentation

**Priority:** medium

> As a person setting up or using the notepad, I want basic written setup and usage instructions, so that I can run the app and learn how to use it.

| ID | Given | When | Then |
|---|---|---|---|
| AC-049 | I have the project and a Google Cloud account | I follow the setup guide | I can configure the PostgreSQL 16 database and settings, start the app and reach the sign-up screen |
| AC-050 | the setup guide mentions passwords, keys or connection strings | I read it | they appear only as angle-bracket placeholders such as <database-password>, never as real or example values |
| AC-051 | I am a new user | I read the usage guide | it explains sign-up, creating, editing, searching and deleting notes, autosave, deleting my account, and the notice about sensitive data |

## EPIC-008: Assumptions and exclusions for this version

### US-020: Assumptions and exclusions are recorded

**Priority:** medium

> As a project owner, I want the confirmed assumptions and exclusions stated in the requirements, so that nobody mistakes this personal notepad for a utility system and scope stays small.

| ID | Given | When | Then |
|---|---|---|---|
| AC-052 | the requirements are reviewed | the open assumptions are checked | they record that: (1) energy-sector regulations (NERC CIP, NIS2, IEC 62443/61850, consumption-data rules) are treated as not applicable because the app is personal and holds no utility, meter, billing or grid data, which the human should confirm and which is not legal advice; (2) the region is unspecified and data protection is at a basic good-practice level; (3) scale is a handful to a few thousand users with no fixed deadline; (4) no external services are needed |
| AC-053 | the requirements are reviewed | password reset is looked for | it is not included in this version; adding reset by email would need an email provider and an API key and would be a separate decision, so a user who forgets their password cannot recover the account in this version |
| AC-054 | the requirements are reviewed | the exclusions are checked | no requirement covers a native mobile app, offline use, rich text, tags, attachments, sharing, collaboration, payments, or integration with meter, billing, GIS, asset-management or SCADA systems, outage notifications or regulatory reports |
<!-- sdlc:auto:end epics -->
