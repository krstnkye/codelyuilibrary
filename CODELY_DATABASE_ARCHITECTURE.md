# Codely database architecture

**Status:** Milestone 3.6B foundation; not connected to the founder-facing application.
**Source baseline:** `e55e8772dd36bd4d4875f174720656a4109bf15c`.

## Decision

Codely will use PostgreSQL as the authoritative shared store for account-scoped data. The application accesses it only through server-side repository interfaces in `server/persistence/`. Supabase is a compatible managed PostgreSQL and private-object-storage candidate, but no provider has been provisioned or approved.

The current JSON files remain an explicit `json` compatibility and migration source. Selecting `CODELY_PERSISTENCE_DRIVER=postgres` requires `DATABASE_URL`; failure is a visible 503 condition and must never create or switch to a local account database.

## Boundaries

- Browser: temporary preferences, caches and recoverable drafts only. It never receives database credentials.
- Node server: authentication, authorization, validation, transactions and repository selection.
- PostgreSQL: accounts, hashed sessions, projects, immutable revisions, personalization, brand profiles, asset metadata, AI usage reservations and idempotency.
- Object storage: private uploaded bytes. PostgreSQL stores ownership, checksum and storage key only.
- Generated registry and Knowledge Core: versioned application artifacts, not user records.

## Repository interfaces

`server/persistence/contracts.js` defines the required account, session, project, personalization, brand, asset, usage and idempotency operations. Implementations must enforce owner scope server-side. The first concrete PostgreSQL implementation is the project repository in `server/persistence/postgres.js`, including a transaction, row lock, immutable prior revision and compare-and-swap update.

The founder-facing server has intentionally not been changed to use these repositories. Cutover requires live PostgreSQL acceptance, complete repository implementations, migration dry-run approval and frontend integration.

## Availability and compatibility

Application startup must compare `codely_schema_migrations` with the application schema version. An older or newer incompatible schema fails readiness with `schema_version_mismatch`; normal startup never runs destructive migrations. Migration execution uses a separately authorized least-privilege role and serialized release step.

Connection pooling, statement timeouts, TLS verification, backup configuration and provider RLS claims remain environment deployment requirements. They are not validated in this branch because no PostgreSQL runtime or cloud service was available.

## Environments

| Environment | Database | Data policy |
|---|---|---|
| Founder development | One approved shared development database | Confirmed founder records only after migration approval |
| Agent development | Separate disposable database | Synthetic accounts only |
| Automated tests | Ephemeral database with an explicit opt-in | Synthetic data; fail if target is not verified as test |
| Staging | Separate managed database and private storage | Sanitized or synthetic acceptance data |
| Production | One production database and private storage | Customer data; no agent/test access |

See `CODELY_ENVIRONMENT_SEPARATION.md` for existing safeguards and `CODELY_CROSS_DEVICE_SETUP.md` for the future device procedure.
