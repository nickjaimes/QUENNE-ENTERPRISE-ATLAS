# Verification — GEN II

Run `node --test tests/*.test.cjs`.

Original automated engine tests:
1. Same-department role ranks first; paused roles excluded.
2. Missing evidence, reviews and incomplete tasks block approval.
3. Latest adverse verdict blocks approval until a Ready review supersedes it; completion and closing record correct history; closed evidence mutation is blocked; valid handoff shape.
4. Invalid transitions and missing operator identity are rejected.

Additional privacy tests: GEN I migration, invalid record rejection, duplicate ID rejection, mission validation, and restrictive content policy checks.

Run syntax checks on all JavaScript sources. These tests cover the deterministic engine, not full browser behavior. Visual and end-to-end browser tests remain unverified.

Manual smoke test checklist:
- Navigate all views; verify sample data is identified.
- Create/edit a workflow and filter it by department/status.
- Route a workflow; confirm the owner changes locally.
- Create a mission with linked tasks, evidence, and review entries.
- Confirm approval is blocked until the linked tasks are Done and latest reviews Ready.
- Review, approve, close, reopen and inspect recorded history.
- Export a mission packet and verify its schema ID; do not share sensitive contents without review.
- Export a workspace backup; import only a trusted file in a disposable workspace and verify recovery.
- Test on desktop and mobile sizes.

Do not use live operational or personal data in test exports.
