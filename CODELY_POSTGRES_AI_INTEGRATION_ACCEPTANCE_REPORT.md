# Codely PostgreSQL AI Integration Acceptance

## Scope

- Exact checkpoint: `eae23a001961bb678199009a547e4d8ed63471d2`
- Previous accepted checkpoint: `e23842257e6ee34082d46b3088ca79dc4221e15f`
- Test data: disposable PostgreSQL and synthetic Alice/Bob accounts only
- PostgreSQL endpoint: local Docker Compose fixture (`127.0.0.1:55432`, database `codely_test`)
- Provider: deterministic in-process mock; no paid provider or credential used

## Commands and results

```text
npm ci --ignore-scripts                         PASS
bash qa/postgres/run-acceptance.sh             9 PASS, 0 FAIL, 11 TODO
npm test                                       178 PASS, 0 FAIL, 9 SKIP, 27 TODO
```

Targeted changed-area tests passed: 21/21 (`ai-provider`, usage/idempotency,
HTTP composition, private storage and auth repositories).

An isolated fresh-database run of `qa/postgres/application-http.acceptance.test.cjs`
passed 1/1. It verified two application instances sharing sessions, projects,
personalization, assets and AI usage, account isolation, restart persistence and
authenticated asset deletion.

## AI acceptance

| Requirement | Result | Evidence |
|---|---|---|
| Durable reservation before provider dispatch | PASS | Repository and provider tests; live PostgreSQL usage ledger test |
| Account/server quota enforcement | PASS | Concurrent reservation and quota tests; fresh two-instance HTTP test |
| UUID request validation | PASS | `serve.js` validation and endpoint tests |
| Duplicate dispatch prevention | PASS | Durable request UUID duplicate test returns conflict before provider work |
| Durable usage reporting | PASS | Cross-pool summary and two-instance status checks |
| Abandoned reservation recovery | PASS | Same-account stale reservation release test |
| Expired idempotency claim recovery | PASS | Atomic claim reclamation test |
| Concurrent recovery | PASS | Transaction/advisory-lock repository tests |
| Rollback and failed provider release | PASS | Provider/repository failure tests |
| Crash window after provider dispatch | PARTIAL | Reservation recovery is covered; complete provider-result replay/storage is not demonstrated |
| Application-wide AI persistence | PARTIAL | Synthetic PostgreSQL test factory is wired; normal founder server remains explicit JSON legacy mode |

## Prescribed harness finding and correction

The original combined sequence ran repository tests and then the HTTP test
against the same database. Those earlier tests consumed Alice's daily quota,
causing the HTTP test's first AI request to return `429` at line 94. This was a
QA fixture-isolation defect, not an application failure. The corrected
`run-acceptance.sh` now recreates the disposable database, migrations and
synthetic fixtures between phases, and the HTTP fixture sets its rate limit
explicitly. The production quota and meaningful HTTP 429 assertion are
unchanged.

Correction verification:

- Repository phase on a fresh database: 9 PASS, 0 FAIL, 11 TODO.
- HTTP phase on its independently provisioned database: 1 PASS, 0 FAIL.
- Combined corrected harness: PASS.
- Repeated combined executions: PASS with identical phase counts.
- Synthetic account isolation and quota exhaustion: PASS.

## Application-wide status

- Authentication and durable sessions: implemented in the PostgreSQL test composition; normal server remains JSON-backed.
- Project HTTP routes: exercised by the synthetic PostgreSQL factory and two-instance test.
- Personalization, brand and asset routes: exercised by the synthetic factory and two-instance test.
- Binary private storage/authenticated downloads: PASS in isolated two-instance test using local private storage.
- Membership/client-workspace composition: not part of this checkpoint's PostgreSQL activation; TODO.
- Founder PostgreSQL activation: BLOCKED. `serve.js` intentionally rejects PostgreSQL for the legacy application until centralized wiring is complete.

## Preserved TODOs and blockers

The proactive release inventory remains explicit: 27 TODOs in the full suite,
including live TLS verification, transaction-failure injection across every
repository, complete application-wide PostgreSQL selection, membership/client
workspace composition and frontend gates. TODOs are not acceptance.

## Severity and remediation

**P2 — QA-001: shared harness quota contamination.** The prescribed combined
script is order-dependent and reports a false HTTP failure after repository
tests consume the synthetic account quota. Owner: Agent 03 QA infrastructure.
Remediation: isolate/reset database state between phases and make rate-limit
configuration explicit.

**P1 — APP-001: founder application PostgreSQL activation incomplete.** The
normal `serve.js` application remains deliberately JSON-backed and does not
compose the PostgreSQL repositories. Owner: Agent 01. Remediation requires
application-wide repository wiring, live TLS configuration, two-process
acceptance, and founder-environment safeguards before activation.

## Verdict

Repository and synthetic PostgreSQL AI persistence: **PASS** for the tested
scope. Two-instance synthetic HTTP behavior: **PASS** on a clean database.
Combined acceptance script: **FAIL (P2 QA isolation defect)** until reset
between phases. Founder PostgreSQL activation and production readiness:
**BLOCKED** pending application-wide wiring and remaining release gates.