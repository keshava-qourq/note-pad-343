<!-- sdlc:auto:start adr -->
# ADR-0004: Use Google Cloud for Cloud

Status: Accepted  
Date: 2026-12-18

## Context and Problem Statement

Which Cloud technology does the project use? Decided in architecture v1.

## Considered Options

- Google Cloud
- AWS
- Azure

## Decision Outcome

Chosen option: Google Cloud, because The project's platform: Cloud SQL for the database, a Compute Engine VM for the API container, Firebase Hosting for the website, Secret Manager for settings and Artifact Registry for images. All encrypt data in transit and at rest by default, and the $500 budget is ample.

## Consequences

A VM is managed by the team (patching, restarts), unlike Cloud Run. In return the platform stays uniform and costs are predictable.
<!-- sdlc:auto:end adr -->