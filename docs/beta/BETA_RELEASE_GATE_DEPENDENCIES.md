# Beta release-gate dependencies and frontend contract review

Source base: `96d09899dfe62cf802e47e4ff02a1c2d20b29a31`.
This is an isolated source and host-configuration review, not a combined beta
candidate or activation approval. CODELY-BETA-SCOPE-001 requires durable
storage before invitation-based beta operation.

## Individual expiry API contract

On the older frontend base `7420106`, an expired tester's
`POST /api/auth/login` returned HTTP 403 `renewal_required` with paid-renewal
instructions; the beta browser substituted appropriate copy. The scoped
backend correction already exists at `b6b681e00859ffac9a2a360bc0ae15e67f8aaa09`
and is an ancestor of this branch. In beta mode it returns HTTP 403
`beta_access_ended` with private-beta wording. Outside beta mode the same
expired paid member still receives 403 `renewal_required`. The correction does
not alter authentication, invitation expiry, global 410 cutoff or rate limits.
`node --test tests/auth.test.js tests/beta-http.test.js` passed 13/13 on the
current storage-remediation base. This is local synthetic evidence, not a
test of a combined frontend/backend deployment.

**Codex 02 handoff:** consume the server's `beta_access_ended` code in beta
UI when composing the accepted frontend with this backend line. Do not treat
all 403s as beta expiry, rewrite authorization responses generally, or change
the non-beta `renewal_required` contract. Codex 03 should test both raw API
responses, the browser copy, individual invitation expiry, revoked sessions,
global cutoff and rate limits on the exact combined SHA.

## Creator public/private export boundary

The separate proposed frontend head `985effb14dc50e8a60fffd8f6428633b671a6b6e`
requires explicit review of initial, changed and legacy public-facing copy,
keeps the full project archive private, and restricts the public website ZIP
to reviewed HTML/CSS/JS and generic instructions. It is not in this beta
storage branch or the frozen service. Codex 03 has not independently accepted
its combined behavior. No newer Codex 02 schema proposal was published in the
fetched authorized branches at this review point; inspect any new exact SHA
before integration.

Before accepting a revised schema or metadata contract, verify these
constraints with synthetic data:

1. `core/project.js` has `schemaVersion: 1` and preserves JSON-only project
   `settings` with a 20,000-character bound. The proposed approval record is
   inside `settings.creator.publicContent`. Test its size at the permitted
   page/block limits and fail clearly if full review cannot fit; do not silently
   drop approval or content.
2. Existing and legacy projects have no approval record. They must remain
   readable and editable, retain their IDs/revisions, and block public export
   until review. Do not rewrite projects in bulk to invent approval.
3. `server/project-store.js` normalizes projects, enforces `ownerId`, and
   compares revisions on update. Approval must travel through the same owner
   and compare-and-swap path, and a conflicting save must not overwrite another
   user's or a newer revision's decision. Browser-local drafts are not a
   server authorization source.
4. Public export may contain only approved public surface fields and required
   runtime assets. Internal objectives, planning notes, `project.json`,
   blueprints and private metadata remain in the labelled private archive.
   Credential-pattern checks add defense but cannot replace field approval.
5. Backups must capture the original project and approval metadata. Restore
   into a separate synthetic directory, verify original IDs/revisions and
   account isolation, and recheck public export. Never mutate founder data.
6. An older runtime may ignore approval metadata and offer mixed archives.
   In-place rollback to an older exporter is therefore unsafe for publication.
   Pin the accepted runtime, close export access during rollback, and require
   the same privacy regression before reopening it.

An approval marker records a user's local review of content; it is not an
authentication control. The server remains authoritative for access and
project ownership. A human still reviews the resulting website and assets
before publication. Codex 02 should provide the exact proposed branch/commit
and persistence changes for this contract check; Codex 03 should independently
exercise saved, restored, legacy, conflicting and cross-account projects.

## Actual host and durability gate

The founder-authorized Render dashboard observation already recorded in
`RENDER_LIVE_ASSESSMENT.md` was corroborated in the signed-in Chrome profile:
`codely-beta` is a Free Node web service on frozen
`beta/private-preview-7day`, last successful deploy `adbbfdc7a5b5c47e5dce41cbd477d128757775a8`.
The visible service settings show `npm ci --omit=dev --ignore-scripts`,
`npm run start:beta`, and `/healthz`. No 30-day code was deployed. The earlier
disk assessment found no persistent disk. The current Free tier cannot
retain this file-backed beta's accounts, revocations, projects, workspaces or
hashed sessions across service spin-down/redeploy. The prior signed-out host
preflight returned `/` and `/api/auth/session` 410 and eventually `/healthz`
200; it did not test retention. No hosted restart was performed here.

The compatible near-term option remains one approved paid Render web
instance with a persistent disk mounted at the exact `CODELY_DATA_DIR`, plus
an encrypted off-service backup and checked restore to a new directory.
Render's published Free and disk rules support this distinction; obtain the
workspace-specific quote and explicit founder spending approval before any
upgrade. PostgreSQL is not a configuration-only substitute because the beta
HTTP routes still use file stores. A separate database migration and
independent acceptance would be required.

The pinned external start command must run
`node tools/beta-start-gate.js && node serve.js`. Keep the frozen seven-day
runtime and 30-day data in different directories. Before rollback, close
access, make and verify a fresh encrypted backup, restore to a new isolated
directory, run `npm run beta:rollback-check`, and verify revocations,
identities, revisions, profiles and expiry. Never point the frozen runtime at
newer writable data. An older snapshot requires an explicit loss assessment
for subsequent writes.

## Remaining release gates

| Gate | Current status | Exact next evidence |
| --- | --- | --- |
| Durable host | BLOCKED: current service Free, no disk | Approved paid or already-owned durable mount, verified path and startup gate |
| Off-service backup | NOT TESTED on host | Quiescent encrypted backup, digest verification, isolated restore, access controls |
| Restart/retention | NOT TESTED on host | Synthetic project, workspace, profile, revocation and session survive controlled restart and redeploy |
| Feedback | NOT TESTED at provider | Identify approved HTTPS form, synthetic submission/export, ownership and retention policy |
| Safe rollback | Local synthetic checks only | Closed-traffic hosted drill using separate store and revocation-preserving comparison |
| Combined frontend/backend | NOT INTEGRATED | Accepted Codex 02 export proposal plus `b6b681e`, exact-SHA Codex 03 acceptance |
| Activation | HOLD | Independent acceptance, durable-storage and backup evidence, founder approval |

No billing, Render configuration, deployment, founder account, frozen beta,
main or production state was changed by this checkpoint.
