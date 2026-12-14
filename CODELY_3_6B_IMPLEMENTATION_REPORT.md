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
- `createPostgresTestApplication()` provides a controlled asynchronous HTTP composition path only when `CODELY_ENVIRONMENT=test`, `CODELY_ALLOW_TEST_DATABASE=true` and `CODELY_ENABLE_POSTGRES_HTTP_ACCEPTANCE=1`. It waits for schema readiness, injects one repository set, exposes an explicit close operation and returns 503 for unwired routes rather than mixing drivers. AI routes require the additional `CODELY_ENABLE_POSTGRES_AI_ACCEPTANCE=1` guard. Normal `npm start` and the founder data environment are unchanged.
- The synthetic PostgreSQL application exposes authenticated `GET/PUT /api/account/settings`, `/api/account/favorites` and `/api/account/collections` through one account-scoped route adapter. Settings include preferences and Recently Used data with optimistic revision checks; collection writes retain their repository revision checks. Favorites replacement is atomic but does not yet have an independent compare-and-swap revision, so that concurrency gap remains explicit.
- Authenticated `GET/PUT /api/account/brands` and owner-scoped brand detail retrieval now use the existing revision-protected Brand Profile repository. Brand records are reusable account data; the device-local Brand Kit UI is not yet connected and remains honestly local.
- An explicit-root local private-storage adapter streams uploads to a temporary file, enforces per-kind size limits and media signatures, computes SHA-256 before metadata creation, verifies size/digest/signature again on every authenticated read, and moves deleted objects to a recoverable trash area. Authenticated asset routes support private project/brand files, fonts and profile photos without exposing storage keys or public URLs. PostgreSQL application acceptance supplies one shared disposable storage root; the founder application does not activate these routes.
- `qa/postgres/application-http.acceptance.test.cjs` now provides the real two-application acceptance path for Agent 03: separate listening servers and pools share a durable sign-in session, projects, settings, favorites and collections; concurrent project saves produce one revision conflict; a second account is isolated; a newly created application instance recovers the first account's session and project. It is appended to the disposable database runner and uses synthetic accounts only.
- Provider-independent repository method contracts for accounts, sessions, projects, personalization, brands, asset metadata, usage and idempotency.
- Explicit `json` or `postgres` configuration. PostgreSQL mode requires `DATABASE_URL` and cannot silently fall back.
- Test-database opt-in guard and environment/schema-version validation.
- PostgreSQL v1 migration with stable UUIDs, ownership, constraints, indexes, immutable project revisions, hashed sessions, durable throttling, AI usage ledger, idempotency and RLS policies.
- Concrete PostgreSQL project create/list/get/save/history repository. Save uses a transaction, row lock and compare-and-swap revision.
- Project Core contract and frontend state/error mapping.

## Deliberately not integrated

The founder application still uses the validated JSON stores. The test-only PostgreSQL application factory wires authentication, projects, personalization, Brand Profiles, optional private local storage and opt-in durable AI usage, but the normal founder launcher does not activate it. Result idempotency/replay, abandoned-reservation recovery, client workspaces, membership expansion and a production object-storage provider remain incomplete. PostgreSQL is not installed locally, so the new HTTP composition still requires Agent 03's live database and two-instance acceptance.

No real account, project, asset or browser record was modified. No cloud service was provisioned and no site was deployed.

## Current completion branch

`codex/milestone-3-6b-postgres-completion` starts from unified founder master `2616802`. Agent 03 previously accepted schema v2 and the repository foundation against disposable PostgreSQL at `b2e0b4b`. The branch now includes async authentication/project composition, personalization, Brand Profiles, private local binary storage and an opt-in durable AI boundary. The exact continuation is abandoned-reservation and idempotent-result recovery, followed by remaining membership/client-workspace composition and Agent 03's live two-instance acceptance.

## Durable AI HTTP checkpoint

- Hosted AI Studio and Ask Codely calls can use the centralized PostgreSQL usage repository. Both reserve the same account/server allowance before dispatch and commit or release the durable reservation afterward.
- The HTTP boundary generates or validates `X-Codely-Request-Id`. Reusing an accepted UUID returns `409 duplicate_ai_request` before a second provider call. Response replay is not implemented yet.
- PostgreSQL AI routes remain off unless the explicitly synthetic HTTP environment also sets `CODELY_ENABLE_POSTGRES_AI_ACCEPTANCE=1`; the founder JSON application is unchanged.
- Full `npm test`: 177 passed, 9 live-environment checks skipped, 27 explicit acceptance TODOs and 0 failed (213 total). `npm run lint` passed for 353 files/809 recipes. `npm run check` remained clean at 809 components, 57 chunks, 300 reduced-motion recipes and 953 approved Knowledge resources.
- Remaining durability gaps: operator-wide cleanup of abandoned rows, idempotent result replay, transaction-failure injection and server-wide administrative usage summaries.

## Interrupted-operation recovery checkpoint

- A hosted-AI reservation older than the bounded `CODELY_AI_RESERVATION_TIMEOUT_MS` threshold is released transactionally when that account next reserves work. The recovery is marked in provider metadata before quota counts are evaluated.
- Expired idempotency claims are atomically reclaimed with a new request digest and expiry. Completed unexpired responses retain replay behavior and mismatched active payloads remain conflicts.
- Focused deterministic recovery tests pass 18/18. The complete suite now passes 178 tests with 9 live skips, 27 preserved TODO gates and 0 failures (214 total). The reusable live PostgreSQL test now verifies stale reservation release and expired-claim reclamation, but remains unexecuted locally without `DATABASE_URL`.
- Recovery is account-scoped under RLS. A complete operator-wide cleanup/retention job and HTTP result replay remain required; this checkpoint does not mark the proactive release TODO gates complete.

## Restart-safe AI result checkpoint

- Schema V3 adds an explicit provider-dispatch marker. An expired claim with no dispatch marker may be reclaimed; a dispatched processing claim is classified as ambiguous and is never automatically sent to the provider again.
- AI Studio and Ask Codely store a bounded completed result before finalizing the usage reservation. A matching completed request replays the stored result without provider dispatch and reconciles any reservation stranded between result storage and usage finalization.
- Operator cleanup functions use bounded `FOR UPDATE SKIP LOCKED` batches so independent instances can safely release abandoned reservations and remove only unambiguous expired idempotency records. Dispatched ambiguous rows are retained for investigation.
- The corrected Agent 03 PostgreSQL runner provisions separate disposable databases for repository and HTTP phases. Production quota enforcement and the HTTP 429 assertion were preserved.
- Founder JSON mode remains unchanged. Schema V3 and result replay are available only on the experimental PostgreSQL branch; no founder record or asset was migrated.
- Current local validation: `npm test` reports 183 passed, 9 live-environment skips, 27 preserved TODO release gates and 0 failures (219 total); lint passes for 354 files/809 recipes; repository checks report 809 runtime components and 953 Knowledge resources with zero warnings.
