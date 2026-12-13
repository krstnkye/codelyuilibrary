# Milestone 3.6B implementation report

## Implemented

- Pinned `pg` runtime dependency plus a bounded pool factory with strict PostgreSQL-only configuration, certificate-verifying TLS, connection/idle/statement timeouts, safe pool-error reporting, schema readiness verification and graceful close.
- PostgreSQL account repository preserving existing UUIDs, normalized email, nullable pending hashes, compatible scrypt strings, roles, access dates and `sessionVersion` revocation.
- Durable hashed-session repository and transactional opaque-scope authentication throttling; raw tokens, emails and passwords are not persisted by these adapters.
- Canonical ordered migration manifest and full readiness comparison of version, name and normalized SHA-256; same-version schema drift no longer passes readiness.
- Agent 03's reusable disposable-PostgreSQL harness, updated for schema v2 and live account/session/throttle repository acceptance.
- Central persistence composition initializes the configured driver, verifies PostgreSQL schema readiness before exposing repositories, closes failed pools, and validates the complete repository set by default.
- The existing synchronous HTTP application now rejects PostgreSQL mode with `postgres_application_wiring_incomplete` instead of silently opening founder JSON stores. JSON founder mode is unchanged; partial PostgreSQL composition requires an explicit development-only option.
- Owner-scoped personalization repository for revision-protected account settings/preferences/recently-used keys, atomic favorites replacement and revision-protected ordered collections. Credential-like settings keys, unsafe resource identifiers and oversized documents are rejected.
- Revision-protected reusable Brand Profiles plus private asset metadata for project assets, fonts and profile photos. Asset records enforce account-namespaced storage keys, ownership, media/size/digest rules, font license acknowledgment and recoverable deletion tombstones. Binary object storage and HTTP retrieval are explicitly not implemented by this checkpoint.
- Durable AI usage reservations use transaction-scoped server/day and account/day advisory locks before counting or inserting, so independent instances share one allowance. Duplicate request UUIDs are replay-safe; commit/release/failure and daily summaries are durable. Idempotency claims bind a bounded operation/key to a SHA-256 request digest and replay only a matching completed response.
- PostgreSQL Project Core now implements route parity for historical revision reads, restore, duplicate, Project Brain update/clear/context and archive state. `server/projects.js` awaits either synchronous JSON stores or asynchronous repositories, preserving existing JSON behavior while preparing one route implementation for shared persistence.
- Authentication and the server request boundary now await account/session resolution and account mutations. This checkpoint preserves the existing JSON store and in-memory session implementation while removing the synchronous assumptions that prevented repository injection; PostgreSQL repositories are not activated yet.
- Provider-independent repository method contracts for accounts, sessions, projects, personalization, brands, asset metadata, usage and idempotency.
- Explicit `json` or `postgres` configuration. PostgreSQL mode requires `DATABASE_URL` and cannot silently fall back.
- Test-database opt-in guard and environment/schema-version validation.
- PostgreSQL v1 migration with stable UUIDs, ownership, constraints, indexes, immutable project revisions, hashed sessions, durable throttling, AI usage ledger, idempotency and RLS policies.
- Concrete PostgreSQL project create/list/get/save/history repository. Save uses a transaction, row lock and compare-and-swap revision.
- Project Core contract and frontend state/error mapping.

## Deliberately not integrated

The founder application still uses the validated JSON stores. The PostgreSQL account/session/throttle adapters exist but are not wired into `server/auth.js`; personalization/brand/asset/usage repositories remain contracts and schema only. PostgreSQL is not installed locally, so the migrations, grants, RLS, multi-instance behavior, backup and restore are unvalidated.

No real account, project, asset or browser record was modified. No cloud service was provisioned and no site was deployed.

## Current completion branch

`codex/milestone-3-6b-postgres-completion` starts from unified founder master `2616802`. Focused persistence/authentication tests pass 13/13 and lint passes. Live execution remains blocked on an authorized disposable PostgreSQL runtime; `docker`, `podman` and `psql` are unavailable on the current machine. Application wiring, durable usage/idempotency and personalization repositories are the next implementation checkpoints.
