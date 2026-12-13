# Codely cross-device setup

**Status:** future approved setup. Do not use with real founder data yet.

Both devices will clone the same GitHub repository and approved branch, install the locked Node dependencies with `npm ci`, and use local `.env` files containing the same approved development database and private asset-storage environment. Secrets are never copied through Git.

## Planned setup

1. Install a supported Node.js version and Git.
2. Clone `https://github.com/krstnkye/codelyuilibrary.git` and check out the founder-approved commit.
3. Run `npm ci`.
4. Copy `.env.example` to `.env`; set `CODELY_ENVIRONMENT=development`, `CODELY_PERSISTENCE_DRIVER=postgres`, the approved `DATABASE_URL`, TLS policy and storage values.
5. Run a future readiness command that verifies connectivity and exact schema version without migrating.
6. Run `npm start` and use `http://localhost:8080`.

If the database is unavailable, Codely must show shared persistence as unavailable. It must not create an independent device account store or report unsynchronized saves as complete. Local drafts stay visibly local until an explicit successful reconciliation.

## Required physical-device acceptance

Register or confirm a synthetic account on device A; authenticate on B; create on A; retrieve and edit on B; observe the new revision on A; create a simultaneous stale edit and verify 409; sync settings, favorites and an approved private test asset; restart both servers; verify session policy and data; then verify account isolation with a second synthetic account.

No physical PC/laptop acceptance has been performed yet. The current branch has no PostgreSQL runtime and must not be used as evidence of cross-device completion.
