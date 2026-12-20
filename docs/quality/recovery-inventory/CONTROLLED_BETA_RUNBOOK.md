# Controlled beta release and incident checklist

Current disposition is **NOT READY** for a new integrated controlled beta candidate. Production remains **HOLD**. Existing frozen beta service was outside the runtime review.

## Before opening access

- Pin a single reviewed Git SHA and stable rollback SHA. Record on GitHub and in the deployment dashboard. Compare the running startup revision and a loopback smoke from the exact checkout. If runtime-identification diagnostics are unavailable, record the deployed artifact digest and startup source separately.
- Use the authorized isolated beta data environment. Keep invitation material, API keys and backups out of the repository and report. Use HTTPS, secure session cookies, explicit permitted origins and allowlisted invitation access. Confirm closed public registration, disabled admin and payment actions, demo AI, preview isolation and fixed server-side expiration.
- Verify independent tests on the exact integrated candidate and retained permissions for member, expired, administrator and anonymous fixtures. Test pending sign-out and reconnect, preservation of existing permitted beta projects and settings, demo AI, checked preview isolation and the beginner copy/export path. Include mobile admin if any form of admin access is approved outside the beta.
- Use a staged synthetic environment with host process and database configuration equivalent to the intended beta. Confirm controlled restart and repeat preflight with an authorized synthetic test user. Keep independent fixtures and frozen source separate.
- Require recent dependency audit, automated CI and clean generated artifacts. Document unsupported formats, browser and assistive-technology limits, offline limitations and feedback procedure. Founder decision and acceptance are required before opening invitations.

## Data and migration guards

- Know the live persistence mode explicitly. Do not infer Postgres readiness from JSON tests. Confirm data-directory selection, backup custody, restore verification, and safeguards against using founder data in beta.
- Take a verified pre-change backup when a rollout may migrate data. Rehearse backup restoration in a disposable environment. Assess compatibility with both reviewed revisions, use a dedicated least-privilege role and require approval for any destructive migration. Never apply a down migration against participant data merely to roll back application source.
- Validate configured expiry in UTC at boundary time and in user-facing local time. Test extension authorization, record retention, restart, cross-device login and absence of real billing before approving a 30-day rollout.

## Validation, monitoring and rollback

- Record 200/401 role-boundary smoke results, readiness, startup revision and browser results with precise time and environment. Confirm fresh sign-in, one project save/reopen, component preview and export, a demo AI action and sign-out from the same synthetic flow.
- Track availability, auth success and error classes, latency, preview/export failures, worker restarts, memory, deployment revision, quota responses and storage failures. Avoid collecting invitation codes, passwords, session tokens, prompt or project content. Preserve only redacted event metadata with a beta retention limit.
- Assign one incident owner. If access control, private-data isolation, deletion or unsafe billing is suspected, pause invitations and changes while preserving sanitized evidence. Escalate authorization, storage and provider issues to Codex 01, integration/UI defects to Codex 02 and product communication to Claude 02.
- Roll back to the pinned previously approved application SHA and preserved configuration only with owner authorization. Verify schema compatibility before rollback. If it cannot read the current schema, suspend traffic and follow the documented recovery path with a restored copy. Keep the current data snapshot available for reconciliation. Repeat sign-in, isolation, restore and expiry smoke checks before reopening access.
