# Beta retention fault reacceptance handoff

Source branch: `codex/beta-retention-fault-reacceptance`, based on `b64acab8640c0170a1340f2b4f99864e6afafe9f`. The rejected `6287318ff359ccd8856b3cffb8e0bb2ec10f19f8` remains historical evidence. This branch does not activate beta or change founder data, main, the frozen seven-day beta, or Render.

## Repairs

- Before seeding invitations, the beta startup reads and validates the marker, accounts, sessions, and any existing project and workspace stores. Unsupported versions, malformed files, foreign account records, and unreadable files stop startup before a write. The previous implementation could treat an incompatible existing account envelope as absent and reseed it.
- Account seeding now atomically replaces the account file, retains compatible envelope metadata and existing profile fields, and leaves the existing verified marker untouched. A failed replacement leaves the last committed file intact. A new directory is initialized only when genuinely empty; a failed first initialization leaves recoverable files for explicit inspection rather than silently accepting them on the next start.
- The beta launch gate and beta backup/restore validation require storage format version 2. A backup can use an arbitrary backup directory name while its contents still undergo compatibility inspection. Incompatible project, workspace, or session state cannot be certified as a valid backup.
- Existing beta account/session adapters return controlled storage errors. The extended HTTP fixture checks failed sign-in, revocation-sensitive writes, health, and recovery without issuing a usable uncommitted session or weakening revocation.

## Independent reacceptance

Use the [Codex 03 fault matrix](https://github.com/krstnkye/codelyuilibrary/blob/befee06e02b1ba04737ce429f5fd7c1f703e749d/docs/quality/acceptance/BETA_RETENTION_FAULT_REACCEPTANCE.md) from its published QA branch as the authority. Fetch this branch at its exact published SHA and run against disposable synthetic data only:

```text
node --test --test-concurrency=1 tests/beta-recovery.test.js tests/beta-startup-integrity.test.js tests/beta-restart.test.js tests/beta-storage-faults.test.js tests/beta.test.js
node --test --test-concurrency=1
npm run lint
npm run check
```

The focused fixtures cover byte-for-byte preservation of existing files on incompatible startup, profile preservation after a failed invitation withdrawal, synthetic authenticated HTTP restart/restore and cross-account denial, session write/rename failures, revocation, and backup integrity/rollback refusal. Review process exit codes and HTTP status in the independent run. Do not mark combined frontend or hosted retention gates passed from these local tests.

## Remaining gates

- Codex 03 must independently test this exact SHA, including its expanded fault matrix and interrupted restore retry.
- A persistent hosted data volume and separate encrypted backups need approval, then a synthetic hosted restart, redeploy, retention, and rollback drill. No paid service has been purchased or deployed by this branch.
- A store file removed between process lifetimes cannot be distinguished from a legacy optional file at startup. Recovery must compare a verified backup and last committed records before reopening access. No claim of complete hosted retention follows from local tests.
- Frontend save-status and preview readiness acceptance is separate. Production and beta activation remain HOLD.
