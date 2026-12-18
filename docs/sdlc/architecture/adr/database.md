<!-- sdlc:auto:start adr -->
# ADR-0003: Use PostgreSQL 16 for Database

Status: Accepted  
Date: 2026-12-18

## Context and Problem Statement

Which Database technology does the project use? Decided in architecture v1.

## Considered Options

- PostgreSQL 16
- MySQL

## Decision Outcome

Chosen option: PostgreSQL 16, because Relational users and notes with cascading deletion for account removal. Case-insensitive search and ordering by last edited are built in, so no separate search service is needed. Cloud SQL provides encryption at rest and backups.

## Consequences

Search is a per-user ILIKE scan, fine for modest note counts. Full-text search or pg_trgm indexing can be added inside PostgreSQL if needed.
<!-- sdlc:auto:end adr -->