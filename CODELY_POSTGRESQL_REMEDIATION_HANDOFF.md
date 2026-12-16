# PostgreSQL remediation handoff

Target foundation: `codex/milestone-3-6b-database-foundation` at `8deae09de648729bdc1f63e6183f07cb13b742a5`.

## Current evidence

Validated with Docker `postgres:16-alpine`, database `codelyqa`, host port `55432`, synthetic UUIDs only. The migration ran twice, RLS was exercised with a non-owner login role, concurrent project saves produced one success and one `revision_conflict`, and `pg_dump`/`pg_restore` succeeded. The disposable container was removed.

## Implementation work for Codex 1

| Priority | Affected files | Missing work | Required tests / acceptance |
|---|---|---|---|
| P0 | `package.json`, `package-lock.json` | Add pinned `pg` dependency and pool factory with TLS/configuration guards. | Clean checkout installs; connection failure is actionable; no JSON fallback in Postgres mode. |
| P0 | `server/persistence/postgres.js`, new `accounts.js`, `sessions.js` | Implement account and hashed-session repositories; preserve existing scrypt strings and session-version revocation. | Login, logout, restart, expiry, revocation, account enumeration resistance, cross-account denial. |
| P0 | `server/persistence/*`, `server/auth.js`, `serve.js` | Wire repository interfaces into application startup and request context. | Two independent Node processes share records and enforce owner identity. |
| P0 | new `usage.js`, `idempotency.js` | Atomic AI reservation/commit/release and replay-safe request results. | Concurrent reservations never exceed allowance; replay returns original response; failure releases reservation. |
| P1 | new personalization/brand/assets repositories; `server/*` routes | Implement durable favorites, collections, brand profiles and private asset metadata/storage adapter. | Ownership, MIME/size/hash checks, scoped reads, deletion, restart and backup restore. |
| P1 | migration tooling under `tools/` | Add checksum ledger, dry-run import, conflict report, idempotent migration ID, rollback instructions. | Run twice; second run is no-op; synthetic conflict/rollback fixtures; no secrets in report. |
| P1 | `server/persistence/postgres.js` | Add repository-level outage classification and bounded retry policy; never silently switch stores. | Kill database during read/write; API returns documented 503 and preserves local draft. |
| P1 | migration/schema | Validate grants and RLS under least-privilege role, not superuser. | Every private table has owner policy; cross-tenant reads/writes return zero/deny. |

## Existing interfaces

`server/persistence/contracts.js` defines required repositories for accounts, sessions, projects, personalization, brands, assets, usage and idempotency. `server/persistence/config.js` defines explicit `json`/`postgres` mode and schema-version guards. `migrations/postgres/001_codely_foundation.sql` defines the v1 tables, constraints and policies. `server/persistence/legacy-json.js` is migration source only.

## Acceptance gate

Do not claim shared-database readiness until all repository methods are implemented, `pg` is declared, two application instances pass isolation/concurrency tests, an outage is fail-closed, migration repeatability is demonstrated, and application-level backup restoration succeeds.
