# Beta account-store atomic rollback follow-up

This isolated follow-up builds on `471a74cb4e1ac49550e2ded6cc45c576615e72f4`.
The rejected `6287318` checkpoint, frozen seven-day beta, founder data, Render
service, and production are unchanged. Independent acceptance is pending.

## Cause and repair

The prior account adapter validated unsupported envelopes at load, but `add`
and `update` changed its in-memory user array before the atomic file write.
A failed temporary write or rename therefore left an uncommitted profile or
revocation visible in the running process. The adapter now prepares a separate
next state and publishes it to memory only after file replacement succeeds.
Temporary account files use unique names and are removed on failure. Existing
supported version-one envelope metadata is retained. Failed writes propagate
an error and cannot be reported as persisted.
After a store has loaded or committed an account file, its disappearance is
treated as a storage outage rather than a new empty installation. Account
storage failures return HTTP 503 on affected routes and leave the server
alive; readiness returns 503 until the file is available again.

The parent checkpoint already rejects incompatible or malformed account data
before beta seeding, and converts session storage failures into controlled HTTP
503 responses. The beta invitation-expiry API uses noncommercial
`beta_access_ended` wording; regular membership renewal semantics remain
separate.

## Recovery and rollback

On an incompatible account file, stop the beta writer and preserve the entire
data directory byte for byte. Inspect and verify a compatible backup using the
existing `tools/beta-recovery.js` commands documented in
`docs/beta/BETA_PERSISTENCE_REMEDIATION.md`. Restore to a new isolated directory,
verify account identity, profile, invitation and revocation state, then point
the same compatible runtime at that directory. There is no automatic
conversion of unknown account formats. Never start the frozen runtime against
the newer beta store. Keep a separately verified backup before any rollback;
an older snapshot that loses a revocation or project revision must be rejected.

## Local synthetic evidence

- Focused serial account, beta, session, project, workspace, backup and sync
  tests: 51/51 passed.
- Full serial Node test suite: 180/180 passed.
- After the HTTP outage guard, focused auth/beta/project/workspace tests:
  28/28 passed; full serial Node suite: 180/180 passed again.
- `npm run lint`, `npm run check` and `git diff --check`: passed. Inventory:
  2,186 components, 57 categories, zero registry errors. The 937 metadata
  review warnings remain open.
- Account fault injection: incompatible and malformed files leave accounts,
  project and workspace bytes unchanged; ENOSPC rename and EACCES temporary
  write leave committed account bytes and in-memory state unchanged; a
  synthetic avatar survives restart and a later committed revocation. An
  authenticated HTTP sign-in with a failed account rename returns 503, and
  an account file removed after initialization cannot be silently reseeded.
- Parent checkpoint session fault injection: failed rename or temporary write
  yields HTTP 503 and unhealthy readiness, preserves committed session bytes,
  then recovers. Existing backup/rollback tests use disposable records.

These tests do not establish real Render disk durability, hosted restart
retention, multi-process JSON write serialization, external feedback retention,
or independent acceptance. Concurrent writers need a single-writer service or
an accepted transactional database before hosted multi-instance beta use.

## Independent handoff

Codex 03 should test the exact published branch head of
`codex/beta-account-atomic-rollback` using
`BETA_RETENTION_FAULT_REACCEPTANCE.md`. Include incompatible and corrupt
accounts, account add/update write faults, HTTP read/login/logout session
faults, project and workspace failed writes, restart, compatible backup
restore, stale rollback rejection, profile retention and revocation state.
The combined frontend candidate and hosted retention drill are separate gates.
Beta activation and production remain HOLD.
