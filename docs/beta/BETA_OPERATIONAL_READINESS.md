# Private beta operational readiness candidate

Branch: `codex/beta-operational-reliability`, based on the unaccepted storage
repair `4ecb5d6f123ce7067ff72b0fbc2fe38b4f23d652`. This is source and
synthetic local evidence only. CODELY-BETA-SCOPE-001 requires durable storage.
No hosted service, founder record, frozen beta, main, or production was changed.

## Release configuration inventory

| Environment | Intended revision and data | Status |
| --- | --- | --- |
| Founder development | Existing founder-approved JSON runtime and external founder directory; never use beta variables | Unchanged; no founder-localhost check in this batch |
| Synthetic QA | This branch, disposable `codely-beta*` directory outside source, `CODELY_DATA_ENVIRONMENT=synthetic` | Local tests only |
| Private beta | Exact future Codex 03 accepted combined commit; dedicated service and durable `/var/data/codely-beta` mount | Inactive, not deployed |
| Frozen seven-day beta | `beta/private-preview-7day` at `adbbfdc7a5b5c47e5dce41cbd477d128757775a8`; separate store | Protected; never open a newer store with this runtime |
| Public production | Separately controlled environment | HOLD |

The last read-only Render observation in `RENDER_LIVE_ASSESSMENT.md` found the
`codely-beta` Free Node service on the frozen branch, with no persistent disk.
That observation was not repeated against the signed-in dashboard in this
batch. Source `render.yaml` still describes an intentionally blocked Free
example and must not be applied as a release configuration.

Proposed service contract after approval: one Node 22 web instance, build
`npm ci --omit=dev --ignore-scripts`, start `npm run start:beta` (which runs
the compatibility gate before `serve.js`), health `/healthz`, automatic deploy
off, HTTPS proxy, and a persistent disk mounted at the exact data path.
Starter compute and an initial 1 GiB disk are proposals, not purchases or a
validated capacity measurement. A second test service would be a separate
charge and requires approval. Do not treat Render snapshots as the only backup.

Required private beta settings after separate approval: `CODELY_BETA=1`,
strict UTC `CODELY_BETA_START` and `CODELY_BETA_END` within 30 days,
`CODELY_BETA_MAX_DAYS=30`, invitation hashes in `CODELY_BETA_INVITES`, optional
bounded `CODELY_BETA_EXTENSIONS`, `CODELY_DATA_DIR=/var/data/codely-beta`,
`CODELY_DATA_ENVIRONMENT=synthetic`, `CODELY_BETA_DURABLE_STORE_APPROVED=1`
only after mount verification, `CODELY_ALLOW_SIGNUP=0`, `CODELY_AI_PROVIDER=none`,
secure cookie and trusted HTTPS proxy settings. `CODELY_BETA_MIN_FREE_BYTES`
defaults to 67,108,864 bytes and accepts 16 MiB through 1 GiB. This is a
readiness threshold, not a disk allocation or a guarantee of future capacity.
Keep invite hashes, feedback URL and all confidential settings out of Git.
The beta refuses founder paths, database URLs, paid AI keys, public signup,
and hosted temporary storage. No live database is configured for this branch.

## Day-to-day controls and evidence

| Control | Current behavior | Remaining gate |
| --- | --- | --- |
| Health and capacity | Beta `/healthz` checks the marker, directory, disk free bytes, account/session readiness, project and workspace readers. Below threshold or unavailable storage returns 503. Public response has no directory or record data. | Verify Render mount and alerting against health transitions. |
| Errors and privacy | Beta storage transitions and request failures emit fixed-scope JSON events. Exception messages, paths, tokens, request bodies and account identifiers are omitted from those events. | Review actual hosted log retention and access. |
| File disappearance | Once a running process has loaded a project or workspace file, loss of that file refuses reads/writes instead of substituting an empty store. The account adapter has the same guard. | A fresh process cannot infer whether an absent project/workspace file was never created or lost. Durable mount and recovery drill remain mandatory. |
| Backups | `npm run beta:backup`, `beta:verify-backup`, `beta:restore`, and `beta:rollback-check` verify a quiescent synthetic store and refuse overwrite or stale rollback. | Approve encrypted off-service destination; rehearse actual host export and separate restore. |
| Compatibility | Beta marker version, account envelope, hashed session envelope, project and workspace formats are validated at startup or first read. The pinned launch gate rejects incompatible markers. | Independently test old/new runtime boundaries on a disposable copy. |
| Revocation | Remove an invitation from authorized configuration and restart the accepted beta runtime. The record stays disabled and its session version advances. Global emergency stop closes service access without deleting data. | Verify revocation after controlled hosted restart. |
| Expiration | Global route guard returns 410 at the final UTC cutoff; individual invitation expiration returns 403 without paid-renewal wording. | Verify exact intended-host clock and edge. |
| Shutdown | Beta process handles SIGTERM/SIGINT by stopping new connections and draining active requests for at most 10 seconds. Stop traffic and wait for exit before backup. | Run an isolated hosted shutdown/restart drill. |
| Feedback | Preview feedback inside client workspaces uses the workspace store. The optional beta feedback form is an external HTTPS destination. | Verify provider submission, export, access controls and retention; opening the form is insufficient. |
| Post-beta data | No automatic deletion. Keep service closed at expiry, take and verify an encrypted backup, retain according to an approved period, then perform separately authorized cleanup. | Founder must approve retention duration and deletion scope. |

Only one application writer may use this file-backed store. It is not a
multi-instance transactional database. A mounted disk does not correct
application defects or make live multi-file backups atomic.

## Operations and rollback

1. Before any hosted change, record the exact app SHA, branch, configuration
   variable names, disk mount, backup ID and health result. Never print values
   of invitation hashes, passwords or cookies.
2. For a planned stop, close access, signal the single beta process, wait for
   its exit, and verify that no writer remains. Make a backup to an encrypted
   off-service location; run `npm run beta:verify-backup` before retention.
3. Restore only to a new isolated directory. Run `npm run beta:rollback-check`
   against the stopped current store. Reject a recovery point that loses a
   project revision, profile or revocation; reconcile separately with approval.
4. Never deploy the frozen runtime against the newer writable beta directory.
   On failed deployment, leave beta closed, preserve the mounted store and
   backup, and return to the last compatible accepted runtime. Recheck the
   marker and revocation state before reopening.
5. At final expiry, confirm 410 on protected routes. Preserve data and
   external feedback until the approved retention period ends. Cleanup must
   target only the verified beta directory after a checked backup and a
   separate founder decision.

## Acceptance boundary

Local tests exercise monitor transitions, disk threshold, malformed marker,
redacted logging, account/session faults, project/workspace disappearance,
backup and rollback. Hosted restart, capacity under load, off-service backup,
external feedback and independent Codex 03 acceptance are still required.
Paid Render Starter and persistent disk remain proposals; no purchase or
provisioning is authorized here. Beta activation and production remain HOLD.

Executed on the isolated Windows worktree: `node --test --test-concurrency=1`
passed 184/184, `npm run lint` passed, and `npm run check` passed with 2,186
components, 57 categories, zero registry errors and the existing 937 metadata
review warnings. A focused eight-test beta backup/restart/fault set passed
8/8. No hosted shutdown or restart drill was run.
