# Thirty-day beta persistence and rollback remediation

## Source and decision

Codex 03 rejected the complete lifecycle of `c33604a6ccd0025806b481eef6cc2f1472ff31a0` while accepting its time-window and invite restrictions. The independent lifecycle report reproduced loss of records after an empty filesystem restart and destructive rewriting of a disposable newer account store by the frozen seven-day runtime. The original beta, main, founder data and Render service remain unchanged. This remediation is an isolated candidate, not an activation approval.

| Finding | Cause | Candidate action | Remaining gate |
|---|---|---|---|
| Projects, workspaces and profiles disappear after filesystem reset | All three use JSON files beneath `CODELY_DATA_DIR`; the proposed Render Free `/tmp/codely-beta` does not persist across restart/spin-down | Hosted startup refuses a temporary path and requires an approved durable-store attestation | Inspect the actual service, approve durable infrastructure, rehearse hosted restart and restore |
| Sessions end after restart | `server/auth.js` previously kept hashed tokens only in a process Map | Beta-only `beta-sessions.json` saves token digests and enforces expiry and account session version after restart | Independent active/expired/revoked-cookie tests and hosted drill |
| Frozen rollback loses revoked records and profile changes | The seven-day seed rewrites accounts using its configured invite list and does not understand the newer store | Versioned beta marker, pinned launch gate, and prohibition of in-place frozen rollback; verified restore to a separate directory | Codex 03 must exercise the actual deployment boundary and approved recovery point |
| Feedback retention unknown | Beta links to an external HTTPS form and stores no submissions | No false local retention claim | Form owner must demonstrate a synthetic submission, export, access scope and retention |

## Storage architecture

The current beta is a **single-instance file-backed application**. Its account, project, workspace and hashed-session records are separate files under one private directory. The quickest compatible hosted option is a paid Render web service with a persistent disk mounted at a dedicated `codely-beta*` path, plus an owner-controlled encrypted backup location. A disk is available to only one instance and deployment has a short outage. No purchase or service change is authorized by this candidate. Render Free web storage is ephemeral; its Free Postgres database expires after 30 days. See [Render Free limits](https://render.com/docs/free), [persistent disks](https://render.com/docs/disks) and [current pricing](https://render.com/pricing); obtain the account's actual quote before purchase.

The experimental PostgreSQL branch `ffd0fbcd5df634cec871e01f761316cc4cd81bf3` contains repositories, but its ordinary HTTP application still explicitly blocks PostgreSQL activation. The beta also refuses database URLs. Using PostgreSQL now would require a separately accepted application wiring and migration, not a configuration change. No beta or founder records were migrated.

## Recovery and compatibility contract

1. Stop beta traffic and the writer process. Confirm the process is quiescent. The backup tool does not make a live multi-file snapshot transactional.
2. Run `npm run beta:backup -- <codely-beta-data-dir> <new-private-backup-dir>` and `npm run beta:verify-backup -- <backup-dir>` on an approved encrypted destination outside any source repository. The beta wrapper requires a synthetic beta marker and tester-only account store. The imported recovery format records each file's SHA-256 and refuses symlinks, corruption and overwrite.
3. Run `npm run beta:restore -- <backup-dir> <new-codely-beta-dir>`. The target must not exist. Before opening it, run `npm run beta:rollback-check -- <stopped-current-codely-beta-dir> <new-codely-beta-dir>`. This refuses changed state, including lost revocations and project updates, unless the owner approves and separately reconciles the recovery point. Verify record IDs, revisions, profiles, invite revocations, session behavior and exact global/individual expiry with the same compatible runtime before reopening access.
4. Pin `node tools/beta-start-gate.js && node serve.js` outside rollback source selection. An old checkout lacking the gate cannot start through this command. The frozen runtime can still damage a newer store if someone bypasses the pinned command, so never point it directly at the 30-day directory. Use a distinct pre-upgrade snapshot if that runtime is needed. An older recovery point may omit later writes and requires an explicit owner decision and reconciliation.

The manifest detects accidental corruption, not a maliciously replaced archive. It is not encryption. Backup storage permissions, encryption, retention and deletion need operator verification. The beta session file stores token digests, not raw cookies; restored valid sessions intentionally remain valid until expiry or revocation. Beta remains invitation-only, with public registration, admin routes and live AI providers disabled.

## Executed local evidence

All execution used disposable synthetic directories on Windows; no founder or Render data was read or changed.

| Check | Result |
|---|---|
| `node --test tests/beta-recovery.test.js tests/data-recovery.test.js tests/beta-restart.test.js` | 6/6. Actual project and valid cookie reopened from an isolated verified restore; revoked cookie and record stayed revoked on a separate restore; corruption, overwrite and foreign-store refusal passed. |
| `npm test -- --test-concurrency=1` | 177/177 on the workspace-integrity follow-up. |
| `npm run lint` | Passed, 403 files and 2,186 recipes. |
| `npm run check` | Passed, 2,186 components and 57 categories, zero registry errors, 937 existing review warnings, zero Knowledge warnings. |
| `npm test` normal concurrent | 173/175 on its recovery-operations parent. Existing Knowledge mean-search assertion failed and 50 registry searches took 928 ms against 750 ms. Codex 03 observed the same two load-sensitive budgets on both the frozen and 30-day source under CPU contention. Budgets were not changed; the workspace follow-up did not change search code. |

## Outstanding independent and hosted gates

- Codex 03 must retest the combined repair candidate. Prior passing results on separate branches are not combined acceptance.
- Render dashboard access is pending. Service tier, branch, deployed SHA, start command, persistent mount, backups, memory/CPU, restart retention and rollback control are unknown. The source Blueprint is intentionally not activation-ready.
- The external feedback provider has not been tested with a synthetic submission or export.
- Storage failure and interrupted-write recovery require independent fault injection. The file-backed design supports one writer process; a multi-instance beta requires a different accepted store.
- The workspace store previously substituted an empty list for an invalid on-disk format and could expose an in-memory mutation after a failed file replacement. The isolated workspace-integrity follow-up now throws on invalid formats and discards uncommitted cached state on the next read. The subsequent isolated HTTP regression exercises the combined beta runtime with synthetic accounts: a profile photo, project and client workspace survive process restart and checked backup/restore; a failed workspace replacement returns HTTP 500 while retaining committed bytes and records through another restart; an incompatible workspace format returns HTTP 500 on reads and writes without replacing the file; invitation withdrawal denies the original session and another tester cannot read the workspace. This is local file-store evidence, not hosted Render retention or independent acceptance.
- Frontend recovery work on Codex 02's separate beta branch needs integration and independent review. The source-only beta export backport was conditionally accepted in its tested scope; it is not part of this storage candidate.
- Founder approval is still needed for any paid storage, service configuration change, live restart drill, beta activation or production promotion. Beta and production remain HOLD.
