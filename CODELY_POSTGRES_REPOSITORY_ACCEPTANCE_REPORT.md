# Codely PostgreSQL Repository Completion Acceptance

Exact tested checkpoint: `df82c8ed085d5a0090038aa5c61a75d6d02b0139`

The remote branch currently has a newer tip, so this report deliberately evaluates the requested commit object, not branch HEAD.

## Environment and commands

- Docker Compose disposable PostgreSQL 16.
- Node.js with `pg` 8.23.1.
- Synthetic accounts `alice@qa.invalid` and `bob@qa.invalid` only.
- No founder records, credentials, production database, or hosted service used.

```text
npm ci --ignore-scripts
node --test tests/persistence-usage-idempotency.test.js
bash qa/postgres/run-acceptance.sh
npm test
```

## Results

### New repository unit tests

**3 passed, 0 failed**:

- Usage reservation locks account/server budgets and rejects exhausted allowance.
- Idempotency validates keys and replays matching request hashes.

### Live PostgreSQL harness

**9 passed, 0 failed, 11 TODO**:

Passed live checks:

1. Schema v2 readiness and repeatability.
2. Durable accounts, sessions and throttling repositories.
3. Project history and concurrent revision conflict.
4. Settings, Recently Used, favorites and ordered collections.
5. Revisioned brand profiles and owner-scoped asset metadata.
6. AI usage reservations and idempotency across independent pools.
7. Non-owner RLS and account isolation.
8. Query timeout enforcement.
9. Explicit outage failure without JSON fallback.

Backup/restore also passed, restoring three synthetic account rows.

Additional live cross-pool checks passed for:

- Settings stale-revision rejection, favorite deduplication, ordered collections and Bob isolation.
- Brand revision conflicts, unsupported media, missing font license, asset namespace, tombstone deletion and cross-account reads.
- Duplicate AI reservations, account quota enforcement and cross-pool coordination.
- Idempotency digest conflict, account isolation and completed-response replay.

### Regression suite

`npm test`: **168 passed, 0 failed, 8 skipped, 11 TODO**.

The TODO checks remain explicit acceptance specifications for HTTP wiring, live checksum startup checks, live TLS verification, two running application instances, personalization HTTP wiring, binary storage authorization/retrieval, AI provider wiring and idempotency HTTP wiring. They are not acceptance claims.

## Requirement assessment

| Area | Verdict | Evidence and limits |
|---|---|---|
| Revisioned settings/preferences | PASS repository scope | Live stale revision and cross-pool tests passed. HTTP wiring remains TODO. |
| Recently Used | PASS repository scope | Bounded settings document and cross-pool persistence passed. |
| Favorites | PASS repository scope | Atomic replacement and deduplication passed. |
| Collections | PASS repository scope | Ordering and stale revision conflict passed. |
| Brand profiles | PASS repository scope | Revision conflict and owner scoping passed. |
| Asset metadata | PASS metadata scope | Media, size, digest, namespace, project ownership, font-license and tombstone behavior passed. No binary object storage or authenticated download exists. |
| AI usage | PASS repository scope | Durable reservations, duplicate protection, account quota and cross-pool coordination passed. Recovery/reconciliation after process crash and provider/HTTP integration remain untested/TODO. |
| Idempotency | PASS repository scope | Digest binding, replay, mismatch rejection, account isolation and cross-pool behavior passed. Interrupted-operation recovery and HTTP integration remain TODO. |
| Transactions/rollback | PARTIAL | Repository transactions use rollback paths and stale writes do not replace data; explicit injected mid-transaction failure tests are not yet present for every repository. |
| Session expiration | PARTIAL | Durable hash/revocation repository passed; live expired-session behavior through authentication HTTP wiring remains TODO. |
| Password compatibility | PARTIAL | Existing scrypt-format hashes persist through the repository; full authenticated PostgreSQL login flow remains TODO. |
| Application-wide activation | BLOCKED | `initializePersistence()` can compose all repositories, but the legacy HTTP application intentionally rejects PostgreSQL rather than silently falling back to JSON. |
| Two-instance application acceptance | TODO | Repository pools were independent; two complete running application instances remain untested. |

## Confirmed concerns and severity

### P1 — PostgreSQL is not founder-application-ready

The repository layer is substantially implemented, but application-wide HTTP authentication, account APIs, asset downloads, AI usage wiring and idempotency endpoints are still explicit TODOs. PostgreSQL activation must remain blocked.

### P1 — Binary asset storage is not implemented

The asset repository stores metadata and a namespaced storage key only. It does not upload, retrieve, authenticate, hash-check or delete binary objects. Treating metadata persistence as file storage would risk data-loss or unauthorized-download claims.

### P2 — Recovery and reconciliation coverage is incomplete

AI reservation recovery after process interruption, usage reconciliation, idempotency recovery from abandoned `processing` claims, and injected transaction-failure rollback tests need explicit live coverage.

### P2 — Collection and personalization HTTP integration is absent

Repository behavior is tested, but the application cannot yet claim durable account settings, favorites or collections through authenticated HTTP endpoints.

## Integration recommendation

Agent 01 may integrate the repository code and QA tests behind the existing explicit activation guard. Do not enable PostgreSQL in the founder application until the 11 TODO checks are replaced with live tests, binary storage is implemented, and two-instance authenticated HTTP acceptance passes.