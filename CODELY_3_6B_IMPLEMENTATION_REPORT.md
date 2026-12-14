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
- Authentication and the server request boundary now await account/session resolution and account mutations. `createAuth()` accepts the centralized account, hashed-session and throttle repositories and uses them for registration, sign-in, session touch/revocation and account lockouts. The existing JSON store and in-memory sessions remain the unchanged founder driver; the PostgreSQL HTTP entry point is still intentionally blocked pending complete route composition and live acceptance.
- `createPostgresTestApplication()` provides a controlled asynchronous HTTP composition path only when `CODELY_ENVIRONMENT=test`, `CODELY_ALLOW_TEST_DATABASE=true` and `CODELY_ENABLE_POSTGRES_HTTP_ACCEPTANCE=1`. It waits for schema readiness, injects one repository set into authentication and Project Core, exposes an explicit close operation, and returns 503 for client-workspace or AI routes rather than mixing JSON/in-memory persistence. Normal `npm start` and the founder data environment are unchanged.
- The synthetic PostgreSQL application exposes authenticated `GET/PUT /api/account/settings`, `/api/account/favorites` and `/api/account/collections` through one account-scoped route adapter. Settings include preferences and Recently Used data with optimistic revision checks; collection writes retain their repository revision checks. Favorites replacement is atomic but does not yet have an independent compare-and-swap revision, so that concurrency gap remains explicit.
- Authenticated `GET/PUT /api/account/brands` and owner-scoped brand detail retrieval now use the existing revision-protected Brand Profile repository. Brand records are reusable account data; the device-local Brand Kit UI is not yet connected and remains honestly local.
- `qa/postgres/application-http.acceptance.test.cjs` now provides the real two-application acceptance path for Agent 03: separate listening servers and pools share a durable sign-in session, projects, settings, favorites and collections; concurrent project saves produce one revision conflict; a second account is isolated; a newly created application instance recovers the first account's session and project. It is appended to the disposable database runner and uses synthetic accounts only.
- Provider-independent repository method contracts for accounts, sessions, projects, personalization, brands, asset metadata, usage and idempotency.
- Explicit `json` or `postgres` configuration. PostgreSQL mode requires `DATABASE_URL` and cannot silently fall back.
- Test-database opt-in guard and environment/schema-version validation.
- PostgreSQL v1 migration with stable UUIDs, ownership, constraints, indexes, immutable project revisions, hashed sessions, durable throttling, AI usage ledger, idempotency and RLS policies.
- Concrete PostgreSQL project create/list/get/save/history repository. Save uses a transaction, row lock and compare-and-swap revision.
- Project Core contract and frontend state/error mapping.

## Deliberately not integrated

The founder application still uses the validated JSON stores. The test-only PostgreSQL application factory wires authentication, projects, personalization and Brand Profiles, but the normal founder launcher does not activate it. Asset, usage and idempotency public HTTP composition and private binary storage remain incomplete. PostgreSQL is not installed locally, so the new HTTP composition still requires Agent 03's live database and two-instance acceptance.

No real account, project, asset or browser record was modified. No cloud service was provisioned and no site was deployed.

## Current completion branch

`codex/milestone-3-6b-postgres-completion` starts from unified founder master `2616802`. The latest focused authentication/persistence compatibility suite passes locally. Agent 03 previously accepted schema v2 and the repository foundation against disposable PostgreSQL at `b2e0b4b`; the newer authentication injection still needs live HTTP acceptance. The exact continuation is the asynchronous application composition/bootstrap layer, followed by route wiring for personalization, brands/assets and durable AI usage.
