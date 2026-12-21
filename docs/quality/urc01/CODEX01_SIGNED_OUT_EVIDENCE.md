# Codex 01 URC-01 signed-out operational evidence

Observed: 2026-12-21. Candidate: `d9b59e2195649b9cc027289cb2eb7336ae009466`.

This is an isolated synthetic signed-out smoke test. It is **not founder-localhost verification**, does not exercise a founder account, and does not establish that a private founder store or personal project is compatible. No credentials, account records, project contents, private paths or cookies are included.

## Source and environment

- Clean checkout at the exact published URC-01 SHA.
- `origin/main` remained `b5ad3e8aa39175e673e88fc6126be33a44b7a572` and did not contain the candidate.
- The candidate remained 126 commits ahead and zero behind `main`, so it was fast-forward eligible at observation time.
- Loopback server: `http://127.0.0.1:8080`, owned by the expected `node.exe` process started from the candidate checkout.
- Data environment reported `synthetic`; `founderData=false`, `synthetic=true`.
- Beta reported disabled. Public signup reported disabled. AI was explicitly disabled for the smoke test.
- Session endpoint reported no authenticated user and returned a CSRF token for normal sign-in handling.

## Signed-out probes

| Request | Expected | Observed |
|---|---:|---:|
| `/` | sign-in surface | HTTP 200 |
| `/auth/` | sign-in assets | HTTP 200 |
| `/app.js` | protected application source | HTTP 401 |
| `/api/projects` | protected project API | HTTP 401 |
| `/.env` | never served | HTTP 404 |
| `/server/auth.js` | never served | HTTP 404 |

The two successful HTML responses included the configured Content Security Policy and `nosniff` header. No authentication attempt, account mutation, project read/write, beta invitation, AI request, migration, backup or restore was performed.

## Founder-only verification still required

When the authorized founder computer is available, the founder or an explicitly authorized operator must independently verify:

1. The intended repository, branch and full running SHA, with a clean/known working tree and the listener tied to that checkout.
2. The private external founder environment marker and store selection without publishing paths, identifiers or records.
3. Normal founder authentication entered by the founder; agents must not impersonate the founder or reset credentials.
4. Existing projects, settings, customizations and assets before and after a controlled restart.
5. A private backup integrity check and a non-destructive restore rehearsal against a new isolated path.
6. The announced standalone-export workflow. HTTP rendering has evidence; direct-file multipage support is not established.
7. After authorized integration, equality of GitHub `main`, the intended founder checkout and the running build revision.

Until these checks and the founder's integration/activation decisions are recorded, controlled beta remains inactive and production remains on HOLD.

## Safe integration and rollback boundary

Before any protected-branch update, fetch again and run the preflight in `docs/URC01_INTEGRATION_PREPARATION.md`. Integrate only through the protected workflow and only when the observed `main` is the approved base. Never force-push.

Record the pre-integration SHA as the rollback target. If the exact fast-forward candidate fails after integration, stop promotion and beta activation, preserve evidence, and prepare a normal reviewed revert branch that restores the previous tree. Do not reset protected history or replace application data during source rollback. Any code change made while resolving integration requires impacted tests and renewed independent acceptance.
