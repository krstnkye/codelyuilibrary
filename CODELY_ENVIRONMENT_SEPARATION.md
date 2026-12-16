# Codely environment separation

Date: 2026-12-12
Status: proposed controls; no remote environment has been provisioned

## Environment model

| Environment | Data | Access and purpose | Required isolation |
|---|---|---|---|
| Founder development | One approved shared development database and private asset bucket | Founder's authorized PC and laptop; localhost application instances | Never used by automated destructive tests; private credentials on each device |
| Agent development | Per-agent or per-branch isolated database with synthetic users | Feature development and manual testing | No founder/customer records or shared production credentials |
| Automated test | Ephemeral database/schema and temporary asset storage created per run | Deterministic test processes only | Synthetic fixtures; automatic cleanup limited to the verified test target |
| Staging | Separate staging database and bucket | Integrated release acceptance | No production credentials; sanitized fixtures or explicitly approved test data |
| Production | One authoritative production database and private bucket | Future real users after release approval | Restricted roles, backups, monitoring and no agent/test access |

Founder devices use the same founder-development environment only after explicit configuration approval. Production users later share the production environment. No environment silently falls back to another environment's files or database.

## Configuration contract

Use server-only placeholders such as `CODELY_ENV`, `DATABASE_URL`, `CODELY_DATABASE_SSL`, `CODELY_EXPECTED_SCHEMA_VERSION`, `CODELY_ASSET_ENDPOINT`, `CODELY_ASSET_BUCKET`, `CODELY_ASSET_REGION` and provider-specific secret variables. `.env.example` contains names and safe examples only. Real values stay outside Git and browser bundles.

At startup the server validates:

1. The declared environment.
2. Database connectivity and TLS policy.
3. The database environment marker.
4. Compatible schema version.
5. Asset-store configuration when uploads are enabled.

If a configured centralized database is unavailable, startup or private-write readiness fails with an actionable error. Codely must not silently create a device-local account database.

## Destructive-operation safeguards

- Reset/seed commands require `CODELY_ENV=test`, a test database marker, a verified test database name and a one-time explicit confirmation flag.
- Production and founder-development database roles do not receive schema-drop privileges.
- Migrations use a dedicated role, checksum history and an advisory lock.
- Destructive migrations require a reviewed backup/restore plan and separate founder approval.
- CI uses only ephemeral credentials and refuses an endpoint matching known founder/staging/production identifiers.
- Test setup checks the environment marker before creating or deleting records.
- Normal application startup performs compatibility checks, not schema resets.

## Source and release separation

GitHub remains the authoritative source. Local founder work uses the approved testing branch/commit at `localhost:8080`. Agent branches do not automatically deploy or migrate any shared database. The future release flow is contribution branch → integrated recovery branch → validation → staging → founder approval → production release. `main` and public infrastructure remain unchanged until explicitly authorized.

## Local caches

LocalStorage remains acceptable for UI preferences, non-sensitive catalog cache and recoverable drafts. Account-scoped caches must include the immutable account ID, be cleared or quarantined on sign-out/account switch and never be reported as synchronized until the server confirms persistence.
