# Security and privacy

## Public release review — 2026-12-30

The GEN II release was reviewed before changing visibility. The current source and changed files in the three prior GitHub commits were checked for credential patterns, private-key markers and personal email addresses; none were detected in file contents. The older hosting manifest contained a non-credential Site identifier; it is now absent from the current public source tree. Older commits remain in history. The reviewed application has no remote workspace storage, live AI connection, third-party SDK or application telemetry code. Sample records are fictional; Founder name and institutional attribution are intentional.

Hardening: restrictive Content Security Policy, no-referrer policy, import size limit and schema validation, export confirmation, clear local-storage limitations, explicit privacy notice and no automatic data transmission. Nine automated tests passed locally. This is a bounded source review, not a penetration test or guarantee; browser end-to-end coverage, platform-side request logging, and enterprise compliance are not independently audited.

Never store credentials, regulated records or sensitive personal data in Atlas. Browser localStorage is not encrypted by this app. Exports are plain JSON. Imported approvals and review entries are not authenticated signatures. Make backups before clearing browser data.

Please report security vulnerabilities privately via the GitHub repository's private vulnerability reporting option if enabled, or contact the maintainer through an established private channel. Do not post secrets or personal records in issues.
