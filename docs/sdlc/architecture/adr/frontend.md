<!-- sdlc:auto:start adr -->
# ADR-0001: Use React 19 for Frontend

Status: Accepted  
Date: 2026-12-18

## Context and Problem Statement

Which Frontend technology does the project use? Decided in architecture v1.

## Considered Options

- React 19
- Vue
- Svelte

## Decision Outcome

Chosen option: React 19, because Covers the list, search box, editor with autosave status and responsive layout as a single-page app on Firebase Hosting. It uses plain-text rendering so symbols appear exactly as typed.

## Consequences

A client-rendered app needs the API for all data. That matches the no-offline requirement. A routing library is needed for the screens (see packages).
<!-- sdlc:auto:end adr -->