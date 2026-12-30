# Architecture — GEN II

## Runtime

A dependency-free static client with a responsive navy-and-gold command center. HTML loads the coordination engine, existing app controller and GEN II interface. Browser localStorage uses the existing `quenne-atlas-v1` key; GEN II adds a missions array, preserving earlier records. The Site URL and repository are separate systems; GitHub changes do not automatically deploy.

## Data model

| Entity | Core fields |
|---|---|
| Workflow | id, title, department, owner, status, priority, due, detail |
| Agent role | id, name, department, planned platform, availability, detail |
| Decision | id, title, department, rationale, status |
| Knowledge note | id, title, department, detail |
| Mission | id, title, objective, departments, taskIds, stage, evidence, reviews, history, createdAt |
| Audit/activity | Local record of changes; mission transitions include actor, rationale and timestamp |

Departments: sales, partnerships, marketing, customer success, operations, finance/admin, intelligence, knowledge.

## Routing

Candidates are agent roles except those marked Paused. Scores: +60 same department; +6 per unique matched keyword (max +30); +10 for Assigned role; -4 per other open workflow owned by that role (max -40). Sort descending by score and then by name and ID. The operator confirms any assignment; no external agent is invoked.

## Mission state machine

Draft → Review → Approved → Closed. Review can return to Draft. Approved and Closed can reopen Review. Approval and closure require at least one evidence item, at least one recorded council review, latest review per responding partner to be Ready, and every linked workflow to be present and Done. Every manual stage transition requires actor name and rationale. Edits or deletion of linked tasks reopen approved/closed missions. Scope edits clear reviews and move a Review mission back to Draft.

This gate is a local process control—not cryptographic authentication, independent verification, or a guarantee that all four council partners reviewed it.

## QUIN manual handoff

Schema identifier: `quenne.atlas.quin.manual-handoff.v1`.
Packet includes mission identity, linked workflow details, evidence, recorded reviews, and requested responses for MUSE, ChatGPT, Gemini, DeepSeek. Export is explicitly confirmed. No synchronization or automatic transmission occurs. Review packet content before sharing; no external integration credentials belong in the client.

## Next engineering priorities

Durable storage and authenticated identities; true role-based access; review provenance and stronger audit controls; integration adapters with secure server-held credentials; predictive operational analytics; browser end-to-end tests.

## Public edition privacy controls

A restrictive meta content security policy disallows outbound app connections and external scripts, while retaining required local styling. Backup imports are bounded to 5 MiB and validated for field types, statuses, department IDs and duplicate IDs. A public visitor's records are browser-local. A workspace on a shared browser profile is not a private account; do not enter sensitive data. The app does not provide encrypted storage or authenticated approvals.
