# PostgreSQL acceptance contract

This QA package is based on PostgreSQL foundation checkpoint `f01f8ffb9b4c5f9d1a411ef54bdd2518e8a15054`. It uses only synthetic accounts and disposable PostgreSQL data.

## Status policy

- **PASS** means the behavior executed against PostgreSQL and the assertion passed.
- **FAIL** means an implemented behavior violated an assertion.
- **BLOCKED** means the required environment or dependency was unavailable.
- **TODO/PENDING** means the production capability is not implemented; it is never counted as acceptance.

The `missing-functionality.test.js` TODOs are intentionally pending. They must not be converted to passing assertions without live implementation evidence.

## Required gates

1. Every ordered schema migration executes twice without failure and readiness verifies the expected version and history.
2. A non-owner application role can access only rows for its transaction-scoped account identity.
3. Project create, list, get, history and transactional compare-and-swap save work against PostgreSQL.
4. Concurrent writers produce one committed revision and one explicit conflict.
5. Query timeout and connection outage return bounded errors without JSON fallback.
6. Backup/restore reproduces synthetic rows in a separate database.
7. Account/session/throttle repositories have live tests after schema v2. HTTP authentication wiring, checksum verification, live TLS, two-server behavior, personalization, private assets, AI usage and idempotency remain pending until their TODOs are replaced by concrete tests.
