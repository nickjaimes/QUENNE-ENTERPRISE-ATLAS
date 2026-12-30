# QUENNE ENTERPRISE ATLAS — GEN II

Collaborative Enterprise AI Intelligence | QUENNE Research Institute

**Founder & Chief Architect:** Nicolas E. Santiago

Enterprise Atlas is a private, browser-based operations command center for interconnected business departments, workflow coordination, agent role planning, and human-reviewed council missions.

## Current release

- GEN II (2026-12-30)
- [Private deployed application](https://quenne-enterprise-atlas.lemonyhoop4.chatgpt.site)
- Exact GEN II application source mirrored from Site source commit `cf99a4b5487cd56de2042e2bb6f32ea2cf2243a7`.

## Capabilities

- Eight departments and interactive enterprise command map
- Workflow CRUD, search and filtering, priorities and ownership
- Agent-role registry, decision desk, knowledge vault
- Explainable deterministic task routing and confirmed assignment
- Cross-department mission scope, linked work, evidence, reviews and decision history
- Readiness checks before approval and closure
- Manual QUIN JSON handoff; no external agent communication
- Local browser persistence, JSON export/import and workspace reset

## Run locally

Requires a modern web browser; no application build or npm install needed. From the repository root, serve the static files:

```sh
python3 -m http.server 8080 --directory dist
```

Open http://localhost:8080. Sample records are editable; use Workspace to clear them or export a backup. Local data is tied to the browser and origin, not synchronized with the deployed Site.

## Run automated tests

Node.js 20 or newer recommended.

```sh
node --check dist/app.js
node --check dist/coordination.js
node --check dist/gen2.js
node --test tests/coordination.test.cjs
```

GitHub Actions is configured to run the same checks on push and pull request, subject to the account's Actions permissions. See [architecture](docs/ARCHITECTURE.md), [testing](docs/TESTING.md) and [release history](CHANGELOG.md).

## Repository structure

- `dist/index.html`: app shell and navigation
- `dist/style.css`: responsive styling
- `dist/app.js`: GEN I data model, workspace and core views
- `dist/coordination.js`: GEN II deterministic engine
- `dist/gen2.js`: routing and mission user interface
- `tests/`: automated engine tests
- `docs/`: technical and operational documentation
- `.openai/hosting.json`: original private Site hosting manifest; no credentials or automatic deployment workflow

## Boundaries

This is a local decision-support prototype. AI platform names are role definitions, not live integrations. Handoffs require manual transfer, and recorded human decisions are not authenticated digital signatures. Review exports before sharing. Browser-local storage is not encrypted application storage or a durable multi-user database. No production SLA or externally validated forecasts are claimed.

Copyright © 2026 Nicolas E. Santiago / QUENNE Research Institute. Private project; no open-source license is granted by this repository.
