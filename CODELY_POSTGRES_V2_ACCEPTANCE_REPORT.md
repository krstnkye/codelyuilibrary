# PostgreSQL Schema V2 Independent Acceptance

Exact tested commit: `b2e0b4b0de9eed88fbc72b15a97bdf4b4ad513b6`

Environment: Docker Compose disposable PostgreSQL 16, Node.js with `pg` 8.23.1, synthetic accounts only, database exposed on `127.0.0.1:55432`. No founder records or credentials were accessed.

## Commands and results

```text
npm ci --ignore-scripts
bash qa/postgres/run-acceptance.sh
```

Live harness result: **6 passed, 0 failed**. The 6 live checks were:

- Schema version 2 installation and repeatable migrations.
- Durable account, scrypt-compatible hash storage, hashed sessions, revocation and authentication throttle repository behavior.
- Project persistence, history and concurrent compare-and-swap revision conflict across two pools.
- Non-owner runtime role RLS and cross-account isolation.
- Bounded statement timeout.
- Explicit database outage failure without JSON fallback.

Backup/restore drill: **passed**; restored 3 synthetic account rows.

Composition tests: **4/4 passed**. `npm run check`: **passed**, registry 809 components, 0 registry warnings/errors, Knowledge Core 0 validation errors/warnings.

Full `npm test`: **156 passed, 0 failed, 5 skipped, 11 TODO**. The five skipped tests are live database tests when no URLs are supplied to the ordinary test command; the reusable harness supplies them. The eleven TODO tests remain intentionally unimplemented acceptance specifications.

## Migration integrity

`node qa/postgres/schema-v2-integrity.cjs` was run against the disposable database. Baseline history was accepted, and each tampering case was rejected with `schema_migration_mismatch`:

- missing record
- renamed record
- modified checksum
- unknown extra record
- out-of-order version
- checksum associated with the wrong migration

The normalized checksum is line-ending stable: the V2 SQL checksum is identical for LF and CRLF input (`9b30372ebb73624070ddd1933b46113210b9bfc6f4ecdb141dad7b4f9ab82e7c`).

## Remaining implementation gaps

The application-wide PostgreSQL activation guard is intentionally fail-closed. PostgreSQL selection currently rejects the legacy HTTP application rather than silently using JSON, but it is not production-wide PostgreSQL wiring. The TODO suite identifies the remaining gaps: HTTP account/session/throttle wiring, live checksum startup acceptance, live TLS hostname verification, two running application instances, personalization, private assets, AI usage ledger, and idempotency repositories.

## Verdict

Schema V2 and the implemented repository foundation: **PASS for the tested scope**.

Founder application PostgreSQL activation: **BLOCKED** pending completion of the TODO capabilities and application-wide repository integration. No production repository or authoritative branch was modified.