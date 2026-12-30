# Render readiness for the inactive 30-day private beta

## Live host update (2026-12-30)

The founder authorized read-only inspection of the signed-in Render service.
The actual `codely-beta` service is a Free Node web service in Singapore,
connected to frozen `beta/private-preview-7day` at last successful deploy
`adbbfdc7a5b5c47e5dce41cbd477d128757775a8`. There is no persistent
disk. The intended host returned 410 for signed-out root and session routes;
health returned 200 after an initial 502 of unverified cause. No setting,
deployment, data, or billing was changed. See [the redacted live assessment](RENDER_LIVE_ASSESSMENT.md)
for exact evidence, cost boundary and the prepared synthetic retention drill.
The older unverified-host statements below describe the state **before** this
inspection and are superseded by this section.

## Remediation candidate awaiting independent acceptance

The isolated `codex/beta-persistence-rollback-remediation` branch addresses the
two confirmed application blockers without changing the frozen branch or any
hosted service. Beta sessions are now saved as token **digests** under the
isolated data directory. A process restart on the same durable directory keeps
valid sessions; expiry, account disablement, invitation revocation and the
global beta cutoff still invalidate them. A missing, unreadable or malformed
session file must fail startup instead of silently losing sessions. This is a
single-process JSON implementation; it is not a multi-instance session store.

On Render, beta startup now refuses a temporary data path and requires
`CODELY_BETA_DURABLE_STORE_APPROVED=1`. This flag is an operator attestation
after inspecting an actual persistent mount and rehearsing backup and restore;
it does not itself make storage durable. The committed Free Blueprint remains
intentionally non-operational for a retention-dependent beta. No paid service
or durable mount has been created or approved.

The supported beta launch command is `npm run start:beta`, which first runs
`tools/beta-start-gate.js`. The current runtime writes
`betaStoreVersion: 2` in the existing synthetic marker and refuses an unknown
newer format before seeding accounts. An old checkout lacking the gate script
must fail the **pinned external start command** `node tools/beta-start-gate.js
&& node serve.js`; never replace that command with the old branch's `npm start`
or `npm run start:beta`. The frozen seven-day runtime does not understand this
new marker and can still rewrite it if started directly. Thus in-place code
rollback to the frozen runtime against a newer writable store is forbidden.

For a controlled rollback, first close traffic and preserve a fresh encrypted
backup and file hashes. Restore a verified, explicitly approved earlier
recovery point to a *different* synthetic directory. Keep the latest store and
backup unchanged. Start only a compatible runtime through the pinned gate,
then verify identities, project revisions, profiles, invitation revocations,
session expiry and global cutoff before restoring access. If the desired
runtime is the frozen seven-day build, use its own pre-upgrade snapshot in an
isolated directory; do not point it at the 30-day store or reopen an expired
window. Any records created after that recovery point require explicit owner
reconciliation. Independent rollback acceptance remains required.

The rejected source candidate remains `beta/private-preview-30day` at `c33604a6ccd0025806b481eef6cc2f1472ff31a0`. Remediation branches add beta runtime and recovery tooling without changing that published candidate. The frozen seven-day branch, main, founder data and any Render service remain unchanged. Codex 03 must independently review the final application candidate. Production and beta activation remain HOLD.

## Verified source configuration versus live service

The source candidate's `render.yaml` proposes one Node web service named `codely-private-beta`, plan `free`, region `singapore`, branch `beta/private-preview-30day`, `npm ci --omit=dev --ignore-scripts`, `/healthz`, and `autoDeploy: false`. The remediation branch changes the proposed start command to `node tools/beta-start-gate.js && node serve.js`; it still proposes isolated `/tmp/codely-beta`, which the new hosted gate refuses. Start/end times, invitation hashes, extensions and feedback URL are dashboard-only settings. These are **source proposals**, not evidence of the currently deployed service or an activation-ready Blueprint.

The earlier unauthenticated-dashboard blocker was resolved by founder sign-in.
The live host inspection and its still-unverified items are recorded above and
in the redacted live assessment. Secret values, private records, feedback
delivery and a hosted backup remain uninspected.

## Persistence and session findings

Accounts and invitations are in `CODELY_DATA_DIR/accounts.json`; projects are in `CODELY_DATA_DIR/projects.json`. Revoking an invitation disables its account and increments its session version without deleting records. These JSON files survive process restarts only if the **same directory** survives. The original candidate kept sessions in a process-local Map. The remediation branch writes hashed sessions to `CODELY_DATA_DIR/beta-sessions.json` so valid cookies survive a restart on the same durable store. Browser-local drafts and customizations may also exist independently of these server files and need separate retention review. The beta notice links to an optional HTTPS feedback form; feedback persistence depends on that form provider and has not been verified in Render.

The original disposable three-process drill `node --test tests/beta-restart.test.js` proved that a surviving local directory retains tester UUID and password hash and permits a new login and project retrieval after restart; its old session was rejected. The remediation branch updates the same drill to assert a valid old cookie survives, while a revoked account's cookie fails after restart. This **does not** demonstrate retention on Render Free storage.

The recovery follow-on selectively reuses the independently tested file backup
tool at `2f4df72854858b0dbd02a9be4e6fc245d6016a8f`, with a beta-only
marker and account guard. The Windows synthetic drill took a quiescent backup,
verified its SHA-256 manifest, restored to a new directory, and reopened the
saved project with the original valid session. A separate revoked-state restore
kept its prior cookie unauthorized. Corruption, foreign stores and overwrite
targets were refused. This is application-side evidence only. It does not
establish a Render persistent disk, an encrypted backup destination, an
external feedback export or a live hosted rollback.

## Storage options and current recommendation

| Option | Cost indication | Current-code compatibility | Decision |
| --- | --- | --- | --- |
| Free Render web service with `/tmp` | No compute charge within free limits | Runs the beta, but loses JSON data on spin-down, restart or redeploy | Reject for a data-preserving 30-day beta |
| Paid Render Starter web service plus persistent disk mounted at a dedicated `codely-beta*` path | Render describes Starter web compute from about **$7/month**, plus disk at **$0.25/GB/month**; confirm actual workspace quote before purchase | Smallest change to current single-process JSON design. The remediation candidate persists hashed sessions across process restart on the same disk; one instance and deploy downtime apply. Requires verified private backups. | Preferred near-term option if no already-approved durable service exists; paid approval required |
| Render Free Postgres plus Free web | Free during its 30-day database lifetime, with 1 GB limit and no managed backups | Beta currently refuses database URLs and does not wire its routes to Postgres. Database expiration can interrupt a 30-day beta. | Reject |
| Paid managed Postgres with a compatible web service | Render describes paid Postgres from about **$6/month** plus storage and web compute; verify quote | Requires separately accepted account, project and session repository wiring and a migration/rollback test. Supports future shared instances once implemented. | Future architecture, not an activation shortcut |
| Already-owned approved persistent service | Existing cost and limits unknown until account inspection | Reuse only if the beta's isolation, access controls, retention and adapters are independently verified | Inspect first |

Render's [Free service limits](https://render.com/docs/free) establish ephemeral web storage, the Free Postgres 30-day expiry, lack of Free Postgres backups and Free Key Value restart loss. [Persistent disk documentation](https://render.com/docs/disks) establishes the paid-service requirement, one-instance limit, runtime-only mount and deployment interruption. Check [current pricing](https://render.com/pricing) in the owner workspace before any paid change. Object storage alone is not a transactional account/project database.

## Controlled retention and restart gate

Use only synthetic invited testers and an approved durable beta directory. Before any restart or redeploy, capture a private backup and a SHA-256 manifest for the environment marker, account store, project store and any additional `CODELY_DATA_DIR` files; inspect file *names* and record counts without exporting secrets into QA logs. Verify that the destination is outside source checkout and the marker says `synthetic` / `codely-private-beta`. Restore the backup into a **separate** isolated directory and verify it opens with the exact candidate before touching the service.

Record the service ID, current deployed SHA and health. Authenticate a synthetic tester, create a named synthetic project, record only its account/project IDs and revision, then perform a controlled restart **after separate activation and restart authorization**. Confirm `/healthz`, valid hashed-session continuity on the repaired runtime and revoked/expired-session denial, successful new login with the same invite, same account UUID, project/revision retrieval, and account isolation. Remove a synthetic invite through the approved configuration, restart, confirm refusal and retained disabled record. Verify feedback separately at its configured provider. Repeat a deployment drill with verified backup and rollback. Never perform this drill against founder data or a live unbacked beta.

## Activation configuration and rollback boundary

Only after Codex 03 acceptance, live-service inspection, durable storage approval, verified backup/restore and founder activation approval: pin the accepted beta SHA with auto-deploy disabled; use `CODELY_BETA=1`, `CODELY_BETA_MAX_DAYS=30`, `CODELY_BETA_START=<approved ISO UTC instant>`, `CODELY_BETA_END=<start plus at most 30 exact UTC days>`, dashboard-only hashed `CODELY_BETA_INVITES`, optional bounded `CODELY_BETA_EXTENSIONS`, `CODELY_DATA_ENVIRONMENT=synthetic`, `CODELY_AI_PROVIDER=none`, `CODELY_ALLOW_SIGNUP=0`, `CODELY_COOKIE_SECURE=1`, `CODELY_TRUST_PROXY=1`, and `CODELY_DATA_DIR=<approved persistent codely-beta path>`. Configure a reviewed HTTPS feedback destination and retention policy. Do not place secrets in Git or print invite hashes in handoff logs.

At the exact configured cutoff, protected beta pages and APIs return 410. Emergency shutdown uses Render's service control or an approved expired-window configuration; retain the data and backups. For rollback, disable access, preserve a fresh backup, restore the prior pinned application/settings and independently verify health and record integrity. Never roll an old accounts file over newer records or reactivate an expired seven-day window. Account data cleanup and any paid resource purchase remain separate owner decisions.
