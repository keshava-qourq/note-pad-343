# Deployment Guide

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start how-it-deploys -->
Pushes to `main` run `.github/workflows/deploy.yml`, which builds the API image (if there is a backend) and deploys the SPA to Firebase Hosting. Commits touching only `docs/sdlc/**` don't deploy. Deployments can also be started from the platform's Deployment tab.
<!-- sdlc:auto:end how-it-deploys -->

<!-- sdlc:auto:start environments -->
| Name | Service | Runtime | Scaling | Environment |
|---|---|---|---|---|
| Web frontend | Firebase Hosting | Static React 19 build served over HTTPS, with API URL set through VITE_API_BASE_URL | Managed CDN | dev |
| API server | Compute Engine VM | One Docker container running FastAPI 0.115 with Uvicorn, behind a TLS-terminating reverse proxy on the VM that redirects HTTP to HTTPS | Single small VM, enough for a few thousand users | dev |
| Database | Cloud SQL for PostgreSQL | PostgreSQL 16, encryption at rest (default), SSL required, automated backups | Smallest shared-core tier, resize as needed | dev |
| Image registry | Artifact Registry | Stores the API Docker image | Managed | dev |
| Secrets and settings | Secret Manager | Holds DATABASE_URL and other secrets, read by the VM's service account | Managed | dev |
| CI/CD | GitHub Actions with Workload Identity Federation | Builds and pushes the image, deploys the API to the VM and the frontend to Firebase Hosting, with no long-lived keys | n/a | dev |
<!-- sdlc:auto:end environments -->

<!-- sdlc:auto:start live -->
**Frontend URL:** https://p12a431512918.web.app

**Backend URL:** https://34-89-82-112.sslip.io/apps/12a431512918/

**Database:** PostgreSQL · app

**Version:** 84c8d171b8a2

**Commit:** `84c8d17`

**Finished:** 2026-12-18
<!-- sdlc:auto:end live -->

<!-- sdlc:auto:start topology -->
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
<!-- sdlc:auto:end topology -->
