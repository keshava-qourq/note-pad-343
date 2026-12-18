<!-- sdlc:auto:start adr -->
# ADR-0002: Use FastAPI 0.115 for Backend

Status: Accepted  
Date: 2026-12-18

## Context and Problem Statement

Which Backend technology does the project use? Decided in architecture v1.

## Considered Options

- FastAPI 0.115
- Django
- Flask

## Decision Outcome

Chosen option: FastAPI 0.115, because Automatic request validation gives per-field errors for forms. Dependency injection gives one place to resolve the session user and scope every query to it. It runs as one Docker container on the VM.

## Consequences

Session handling is written by hand (a small sessions table) rather than provided by a framework. This keeps it simple and supports server-side revocation.
<!-- sdlc:auto:end adr -->