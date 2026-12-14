# Milestone 3.6B validation report

## PostgreSQL pool completion checkpoint

- `npm test`: 145/145 passed on the separate completion branch.
- `npm run lint`: passed, 320 files and 809 recipes.
- `npm run check`: passed, 809 runtime components, 57 chunks, 300 recipes with reduced-motion rules and 953 Knowledge resources; zero production registry/Knowledge errors or warnings.
- Focused persistence suite: 9/9 passed, including strict driver selection, bounded TLS pool configuration, redacted outage handling, readiness/schema checks and project compare-and-swap behavior.
- Live PostgreSQL, two-instance, backup/restore and outage acceptance: blocked in this environment because `docker`, `podman` and `psql` are unavailable. Prior Agent 03 evidence is preserved but is not presented as a fresh execution.

## Durable authentication repository checkpoint

- `npm test`: 149/149 passed.
- Focused persistence/authentication: 13/13 passed.
- `npm run lint`: passed, 324 files and 809 recipes.
- `npm run check`: passed at 809 components, 57 chunks, 300 reduced-motion recipes and 953 Knowledge resources with zero production errors/warnings.
- Agent 03 contracts/HTTP: 29/29 passed.
- Verified by deterministic repository tests: pending account creation without a password, scrypt compatibility, UUID/session-version preservation, hashed-session creation/revocation, invalid raw-token rejection, transactional exponential lockout, schema-v2 guard and repeatable additive migration shape.
- Not yet verified: real PostgreSQL syntax/execution for migration 002, durable sign-in after application wiring, multi-instance login, restart, grants/RLS or outage behavior.

## Migration integrity and permanent QA checkpoint

- Agent 03 contribution `80b4dd7` is integrated as an additive QA-only harness.
- Focused persistence/authentication/migration tests: 15/15 passed locally.
- Full `npm test`: 152 passed, 5 live-PostgreSQL checks skipped and 11 explicitly unfinished capabilities reported as TODO (168 total; zero failures).
- `npm run lint`: passed, 332 files and 809 recipes.
- `npm run check`: passed with 809 runtime components, 57 chunks, 300 reduced-motion recipes and 953 approved Knowledge resources; zero registry or Knowledge warnings.
- Agent 03 contracts/HTTP: 29/29 passed.
- Readiness now rejects missing, renamed, checksum-modified and unknown migration records, not only older/newer maximum versions.
- Local QA harness result without Docker: one executable outage assertion passed, five live PostgreSQL tests explicitly skipped and eleven unfinished capabilities remained TODO. No skip or TODO is represented as acceptance.
- Agent 03 live rerun command: `npm ci --ignore-scripts && bash qa/postgres/run-acceptance.sh`. Expected live schema version is 2 and the new account/session/throttle repository test must pass before those repositories are independently accepted.

## Environment

- Windows local development
- `psql`: unavailable
- Docker: unavailable
- Podman: unavailable
- PostgreSQL execution: blocked

## Persistence composition checkpoint

- Focused composition/foundation/server suite: 22/22 passed.
- Full `npm test`: 156 passed, 5 live-PostgreSQL checks skipped, 11 unfinished capabilities reported as TODO, zero failures (172 total).
- `npm run lint`: passed, 334 files and 809 recipes.
- `npm run check`: passed at 809 components, 57 chunks, 300 reduced-motion recipes and 953 Knowledge resources with zero production warnings.
- PostgreSQL configuration now fails closed with `postgres_application_wiring_incomplete` in the existing synchronous HTTP entry point. This is a safety gate, not a claim that HTTP PostgreSQL persistence is complete.

## Personalization repository checkpoint

- Focused personalization/composition/foundation: 19/19 passed.
- Full `npm test`: 161 passed, 6 live-PostgreSQL checks skipped, 11 unfinished HTTP/storage/usage capabilities reported as TODO, zero failures (178 total).
- `npm run lint`: passed, 336 files and 809 recipes.
- `npm run check`: passed with 809 components, 57 chunks, 300 reduced-motion recipes and 953 Knowledge resources; zero registry or Knowledge warnings.
- A concrete live PostgreSQL test now covers settings, preferences, recently used, favorites, collections and cross-account isolation. It remains skipped locally and requires Agent 03's disposable database execution.

## Brand and asset metadata checkpoint

- Focused brand/asset/personalization/composition: 13/13 passed.
- Full `npm test`: 165 passed, 7 live-PostgreSQL checks skipped, 11 unfinished HTTP/storage/usage capabilities reported as TODO, zero failures (183 total).
- `npm run lint`: passed, 338 files and 809 recipes.
- `npm run check`: passed with 809 components, 57 chunks, 300 reduced-motion recipes and 953 Knowledge resources; zero registry or Knowledge warnings.
- Live PostgreSQL coverage now exercises Brand Profile and asset-metadata owner isolation. It remains skipped locally. Binary storage, signed/private retrieval and physical deletion are not implemented or represented as accepted.

## Durable usage and idempotency checkpoint

- Focused usage/composition: 7/7 passed.
- Full `npm test`: 168 passed, 8 live-PostgreSQL checks skipped, 11 unfinished HTTP/storage capabilities reported as TODO, zero failures (187 total).
- `npm run lint`: passed, 340 files and 809 recipes.
- `npm run check`: passed with 809 components, 57 chunks, 300 reduced-motion recipes and 953 Knowledge resources; zero registry or Knowledge warnings.
- The live harness now tests concurrent duplicate usage reservations and cross-pool idempotency replay. It remains skipped locally and must be executed by Agent 03 before acceptance.

## Independent V2 acceptance and async Project Core checkpoint

- Agent 03's `cae7d03` report and live migration-tamper script are integrated unchanged as historical evidence for exact commit `b2e0b4b`.
- Current full `npm test`: 168 passed, 8 live-PostgreSQL checks skipped, 11 explicit HTTP/storage TODOs and zero failures (187 total).
- `npm run lint`: passed, 341 files and 809 recipes. `npm run check`: passed with zero registry/Knowledge warnings. Agent 03 contracts/HTTP: 29/29 passed.
- Existing JSON project HTTP acceptance remains passing after converting the adapter to await sync or async repositories.
- The live PostgreSQL project test now extends through revision lookup, Project Brain, archive/unarchive, restore and duplicate. This expanded path has not been executed locally and needs Agent 03 acceptance.

## Async authentication compatibility checkpoint

- Existing JSON authentication and server acceptance: 20/20 passed.
- Account lookup/mutation, session lookup and server authorization are now awaited throughout the existing route implementation.
- Cookies, CSRF, password verification, paid-access enforcement, admin role checks, account lockouts, project ownership and unauthenticated static protection remain covered.
- This is compatibility preparation, not PostgreSQL authentication acceptance. The PostgreSQL account/session/throttle repositories are not injected into the running application by this checkpoint.

## Repository-backed authentication injection checkpoint

- `createAuth()` now accepts the centralized account, session and authentication-throttle repositories without adding parallel endpoints.
- Registration and account administration use the account repository; successful login creates only a hashed durable session; session reads touch the durable record; logout, password changes and account disable/reset revoke durable sessions; failed-login locks use an opaque SHA-256 scope.
- Focused JSON-founder and repository tests: 28/28 passed, including a second `createAuth()` instance resolving the same durable session.
- Full `npm test`: 169 passed, 8 live-PostgreSQL checks skipped because no disposable database is configured locally, 11 explicit unfinished application/storage checks remain TODO, and 0 failed (188 total).
- `npm run lint`: passed for 342 files and 809 recipes. `npm run check`: 809 components, 57 chunks, 300 reduced-motion recipes and 953 Knowledge resources with zero registry or Knowledge warnings.
- The unchanged JSON route remains the only active application driver on localhost:8080.
- This is not live PostgreSQL HTTP acceptance: normal founder startup still fails closed for PostgreSQL. Agent 03 must use the separately gated synthetic factory to verify real sign-in, restart persistence, expiry/revocation, throttling and two-instance session sharing.

## Controlled PostgreSQL HTTP composition checkpoint

- A synthetic-only application factory initializes persistence before constructing auth/projects and returns a close operation that shuts down the HTTP server and database pool.
- Focused composition proves unauthorized activation fails before persistence initialization, the authenticated project route uses the injected repository, and unwired client-workspace/AI routes return explicit 503 responses rather than opening JSON or process-local stores.
- This local test uses deterministic repository doubles. It does not replace the required live PostgreSQL HTTP, restart, outage or two-process acceptance.
- Full `npm test`: 171 passed, 8 live-PostgreSQL checks skipped, 11 explicit unfinished checks remain TODO, 0 failed (190 total). `npm run lint` passed for 343 files/809 recipes; `npm run check` remained clean at 809 components, 57 chunks, 300 reduced-motion recipes and 953 Knowledge resources.

## Personalization HTTP checkpoint

- Authenticated HTTP acceptance covers revisioned settings/preferences/Recently Used, favorites replacement, collection creation and subsequent reads through the injected repository.
- Focused personalization/auth/server tests: 16/16 passed. Full `npm test`: 171 passed, 8 live skips, 11 explicit TODO, 0 failed; lint passed for 344 files and 809 recipes.
- The live PostgreSQL QA TODO remains intentionally open until Agent 03 executes these actual routes against PostgreSQL from two independent application processes. Favorites currently lack their own compare-and-swap revision and are not represented as conflict-safe.

## Two-instance HTTP acceptance handoff

- Added an executable live acceptance that starts two PostgreSQL-backed HTTP application instances, exercises normal authentication/session sharing, Project Core synchronization and conflict handling, personalization synchronization, account isolation, and restart persistence.
- Local execution: explicitly skipped because `DATABASE_URL` is not configured; no live success is claimed. The PowerShell host also has no `bash`, so the one-command Docker runner could not be syntax-executed here.
- Agent 03 command: `bash qa/postgres/run-acceptance.sh`. A valid result must include the new application HTTP test in addition to the repository, RLS, outage and backup/restore gates.

## Brand Profile HTTP checkpoint

- Brand list/create/detail use authenticated account ownership and the existing optimistic revision repository; a second account receives 404 for another account's identifier.
- Focused brand/asset metadata and composition tests: 6/6 passed; lint passed for 350 files and 809 recipes. Full `npm test`: 172 passed, 9 skipped (including the new live application check), 27 explicit TODO gates, 0 failed (208 total). The live two-instance test now includes Brand Profile synchronization and remains skipped locally pending Agent 03 execution.
- Brand Kit frontend synchronization and private binary brand assets are not represented as complete.

## Private binary storage checkpoint

- Focused storage/metadata/HTTP/server tests: 16/16 passed. Coverage includes traversal rejection, declared-media signature mismatch, size limits, atomic upload, SHA-256 verification, authenticated content retrieval, storage-key redaction, recoverable deletion and missing-byte/integrity errors.
- The live two-instance acceptance now uploads a synthetic profile image through instance A, reads it through B, rejects account B, survives a replacement instance, and deletes it recoverably. This remains skipped locally until Agent 03 supplies disposable PostgreSQL.
- This is a portable local-filesystem adapter for isolated/local environments, not production object storage. Trash cleanup is explicit and no scheduled retention policy is active. Founder assets and source packages are untouched.
- Full `npm test`: 174 passed, 9 live-environment skips, 27 explicit TODO gates, 0 failed (210 total). The higher TODO count preserves the newly integrated proactive Agent 03 release gates; none were suppressed or presented as passes.

## Executed validation

Focused Node tests validate explicit driver selection, no silent fallback, test-target authorization, repository shape, UUID rejection, explicit legacy migration sources, transactional project save SQL, stale revision conflict, schema compatibility and required migration/RLS controls.

- `npm test`: 132/132 passed.
- `npm run lint`: 287 files and 809 recipes passed.
- `npm run check`: 809 components, 57 chunks, 300 reduced-motion recipes and 953 approved Knowledge resources; zero registry or Knowledge errors/warnings.
- `node --test qa/agent03/contracts.cjs qa/agent03/http.cjs`: 29/29 passed.
- `node qa/agent03/browser.cjs`: 21/21 passed.
- `npm run e2e`: passed using the existing installed Playwright dependency from the unified master installation. The isolated worktree itself has no `node_modules`, as expected.

Live PostgreSQL, two-instance, physical PC/laptop, backup/restore and private asset tests are pending by design.

## Security interpretation

Static SQL and mock-client tests prove contract shape and transaction intent. They do not prove PostgreSQL syntax in the target provider, RLS/grant effectiveness, serializable concurrency, TLS, pooling or operational durability. Those are Milestone 3.6B acceptance blockers.

## Durable AI application boundary checkpoint

- `node --test tests/ai-provider.test.js tests/server.test.js tests/persistence-composition.test.js`: 23/23 passed before the final HTTP request-ID assertion was added; the subsequent complete suite passed.
- `npm test`: 177 passed, 9 live-infrastructure skips, 27 explicit TODO gates and 0 failed (213 total).
- Verified with deterministic repository doubles: reserve-before-dispatch, shared Studio/chat limits, commit/release outcomes, duplicate request rejection without provider execution, durable status and unchanged founder JSON behavior.
- The live Agent 03 test now makes AI calls through two independent Codely servers, observes the shared durable count, rejects a duplicate UUID and enforces the account cap. It remains skipped locally without `DATABASE_URL` and is not represented as passed.
- Not locally verified: live PostgreSQL quota concurrency through HTTP, restart recovery of abandoned reservations, result replay, live provider execution or server-wide administrative totals.

## Interrupted-operation recovery checkpoint

- `node --test tests/persistence-usage-idempotency.test.js tests/ai-provider.test.js tests/postgres-http-composition.test.js`: 18/18 passed.
- `npm test`: 178 passed, 9 live-infrastructure skips, 27 explicit TODO gates and 0 failed (214 total). Lint and repository checks also pass with zero registry or Knowledge warnings.
- Deterministic SQL assertions verify same-account stale-reservation release occurs after both quota locks and before counts, and an expired idempotency row is reclaimed with one conditional update.
- `qa/postgres/postgres.acceptance.test.js` now inserts synthetic stale/expired records and verifies live recovery. It remains skipped here because no disposable PostgreSQL connection is configured.
- Global retention cleanup, response replay and injected commit-failure recovery remain open acceptance requirements.

## Schema V3 and stored-result replay validation

- `node --test tests/ai-provider.test.js tests/persistence-usage-idempotency.test.js tests/postgres-http-composition.test.js qa/postgres/application-http.acceptance.test.cjs`: 22 passed, 1 skipped because no disposable PostgreSQL URL is configured, 0 failed.
- `npm test`: 183 passed, 9 skipped live-infrastructure checks, 27 explicit TODO release gates, 0 failed (219 total).
- `npm run lint`: passed for 354 source files and 809 recipes.
- `npm run check`: 809 components, 57 chunks, 300 reduced-motion-covered recipes and 953 approved Knowledge resources; zero registry and Knowledge warnings.
- Deterministic tests verify result storage precedes usage finalization, completed results replay without a second provider call, replay reconciles stranded reservations, and ambiguous dispatched requests return an explicit conflict without dispatch.
- Agent 03's corrected combined harness and historical live PostgreSQL report are incorporated. Live Schema V3 execution, TLS, outage/restart and backup/restore remain independent acceptance gates; they are not claimed from this local environment.
