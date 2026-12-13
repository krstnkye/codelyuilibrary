# Milestone 3.6B implementation report

## Implemented

- Pinned `pg` runtime dependency plus a bounded pool factory with strict PostgreSQL-only configuration, certificate-verifying TLS, connection/idle/statement timeouts, safe pool-error reporting, schema readiness verification and graceful close.
- Provider-independent repository method contracts for accounts, sessions, projects, personalization, brands, asset metadata, usage and idempotency.
- Explicit `json` or `postgres` configuration. PostgreSQL mode requires `DATABASE_URL` and cannot silently fall back.
- Test-database opt-in guard and environment/schema-version validation.
- PostgreSQL v1 migration with stable UUIDs, ownership, constraints, indexes, immutable project revisions, hashed sessions, durable throttling, AI usage ledger, idempotency and RLS policies.
- Concrete PostgreSQL project create/list/get/save/history repository. Save uses a transaction, row lock and compare-and-swap revision.
- Project Core contract and frontend state/error mapping.

## Deliberately not integrated

The founder application still uses the validated JSON stores. Account/session/personalization/brand/asset/usage PostgreSQL repositories are contracts and schema only. PostgreSQL is not installed locally, so the migration, grants, RLS, multi-instance behavior, backup and restore are unvalidated.

No real account, project, asset or browser record was modified. No cloud service was provisioned and no site was deployed.

## Current completion branch

`codex/milestone-3-6b-postgres-completion` starts from unified founder master `2616802`. Focused pool/foundation tests pass 9/9 and lint passes. Live execution remains blocked on an authorized disposable PostgreSQL runtime; `docker`, `podman` and `psql` are unavailable on the current machine. Account/session/usage/idempotency and personalization repositories are the next implementation checkpoints.
