# Inactive beta: read-only Render assessment

Observed 2026-12-30 UTC in the founder-authorized signed-in Render dashboard.
This is configuration and signed-out HTTP evidence, not beta activation,
hosted retention acceptance, or permission to change billing. Scope follows
CODELY-BETA-SCOPE-001 in Codex 02's `codex/beta-scope-followup` branch.

## Observed service

| Item | Read-only observation |
| --- | --- |
| Service | `codely-beta`, web service, Node, Singapore, Free compute |
| Address | `https://codely-beta.onrender.com/` |
| Source | `krstnkye/codelyuilibrary`, branch `beta/private-preview-7day` |
| Last successful deploy | `adbbfdc7a5b5c47e5dce41cbd477d128757775a8`, manually triggered, dashboard Live |
| Build / start / health | `npm ci --omit=dev --ignore-scripts` / `npm run start:beta` / `/healthz` |
| Disk | None. Dashboard states disks are unavailable on Free compute. |
| Deploy mode | Last successful deployment was manual. Auto-deploy setting was not changed; its effective value was not independently confirmed. |

The service's Render project currently lists **one service**, `codely-beta`;
no managed database is listed in that project. This does not rule out an
external database or resources in a different workspace.

The environment page showed variable **names** for beta start/end/invites,
data directory/environment, secure cookies, proxy trust, signup and AI
provider. Values were deliberately not revealed. A feedback destination,
extensions, external database, off-service backup and current data contents
were not verified. The dashboard's project environment label says
"Production"; it does not establish that the Codely beta itself is active.

## Intended-host signed-out preflight

On 2026-12-30 UTC, unauthenticated GET requests returned: first `/healthz`
502 on the first attempt, then `/healthz` 200 on retry;
`/` 410 and `/api/auth/session` 410. No login, invitation, project,
feedback, or private-data request was made. The 410 results are consistent
with closed-window enforcement on the currently deployed seven-day runtime;
they do not prove the unreleased 30-day candidate. A transient 502 during
Free spin-up is a plausible cause of that 502, but was not verified from logs.
Either way, it is not evidence of data retention.

## Storage decision and cost boundary

The current host cannot meet CODELY-BETA-SCOPE-001: Render Free web storage
is ephemeral, and this service has no disk. The application currently stores
accounts/invitations/revocations, projects, client workspaces and hashed
sessions as files below one `CODELY_DATA_DIR`. A Free restart or spin-down
can replace those files. No hosted restart drill should be run against this
service to test retention.

The least disruptive compatible option is one paid Starter web instance with
one persistent disk mounted at `/var/data/codely-beta`, with
`CODELY_DATA_DIR=/var/data/codely-beta`. The current Render compute selector
showed Starter (0.5 CPU, 512 MB) at **USD 7/month**. Render's published disk
price is **USD 0.25/GB/month**; 1 GB would therefore be **USD 7.25/month**
for compute plus disk, before tax, bandwidth overages, backup destination or
other charges. This is an estimate, not a checkout quote or purchase. Confirm
minimum disk size and workspace-specific total in the dashboard before
approval. Starter capacity under beta load remains unmeasured.

Alternatives: an already-approved durable service could be reused only after
isolation and adapter acceptance. Render managed PostgreSQL is not a config
switch: the beta file routes and sessions are not yet wired to PostgreSQL;
that path requires migration, rollback and independent HTTP acceptance. Free
PostgreSQL's expiry and lack of managed backup make it unsuitable for this
30-day retention requirement. Object storage alone cannot replace the
account/project transaction store.

Render documents daily disk snapshots retained for **seven days**. Snapshot
restore replaces the whole disk and discards subsequent writes. A separate,
encrypted, founder-controlled off-service backup and a checked restore to a
new isolated directory remain mandatory. An operator must verify practical
backup export access and the destination's actual cost before activation.

## Controlled synthetic host drill after separate approvals

1. Pin an independently accepted application SHA and the external start
   command `node tools/beta-start-gate.js && node serve.js`; disable automatic
   deployment. Confirm beta remains closed and all settings are isolated.
2. Approve paid compute/disk and a private backup destination. Attach the
   disk at the exact data path above. Confirm the mounted path, synthetic
   marker, file ownership and startup gate before any tester access.
3. On an isolated synthetic service/store, create two invited tester accounts,
   one project with a revision, one client workspace, a profile edit and a
   revoked invitation. Record IDs and counts only. Confirm account isolation.
4. Stop writes, create a quiescent backup with `npm run beta:backup`, verify it
   with `npm run beta:verify-backup`, transfer it encrypted off-service, then
   restore to a **different** synthetic directory. Never overwrite the live
   store. Confirm exact IDs/revisions, revoked status and valid/expired session
   behavior on the restored copy.
5. After explicit restart authorization, restart only the synthetic hosted
   service. Check `/healthz`, authenticate or reuse a valid session according
   to the accepted runtime policy, then verify project, workspace, profile,
   revocation, expiry and tenant isolation. Repeat after a deploy and simulate
   an unavailable disk without allowing an empty-store fallback.
6. Verify a synthetic feedback submission and export in the separately
   authorized HTTPS feedback provider. The current repository cannot prove
   delivery merely by opening the feedback form.
7. Before any rollback, close access and preserve another backup. Never run
   frozen seven-day code against the newer writable 30-day store. Restore an
   approved recovery point to a separate store and run
   `npm run beta:rollback-check`; reconcile any later writes explicitly.

All hosted steps above are **prepared, not executed**. Codex 03 must
independently accept the exact combined application and hosted synthetic
retention behavior. Founder approval remains required for paid resources,
service changes/restart drill and final beta activation. Production remains
HOLD.

Sources: [Render Free limitations](https://render.com/docs/free),
[persistent disk semantics and snapshots](https://render.com/docs/disks),
[current pricing](https://render.com/pricing).
