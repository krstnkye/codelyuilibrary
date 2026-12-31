# Independent QA handoff: beta account and session storage fault repair

**Application under review:** `codex/beta-account-session-fault-remediation` at `471a74cb4e1ac49550e2ded6cc45c576615e72f4` (verified remote head). **Direct parent:** `22b6b657f4c561af9529ea167163b0b71ae0ba50`. Earlier lineage after the rejected retention checkpoint `6287318ff359ccd8856b3cffb8e0bb2ec10f19f8`: `2d53683`, `96d0989`, `cbc62bf`, `ce6d9d8`, `22b6b65`, then `471a74c`. The exact source commit has not been modified for this package. This handoff branch adds evidence only and is **not** a new application candidate.

## Package contents

| File | Purpose |
| --- | --- |
| `CHANGED_FILES.txt` | Complete name/status manifest for direct parent to candidate. |
| `IMPLEMENTATION.patch` | Full diff for that commit, generated with `git diff 22b6b65 471a74c --output=...`. |
| `FOCUSED.raw.txt` | Exact focused Node TAP output, exit 0. |
| `FULL_SERIAL.raw.txt` | Exact full serial Node TAP output, exit 0. |
| `FULL_CONCURRENT.raw.txt` | Exact default `npm test` output, exit 1; both failures and stack traces are at its end. |
| `LINT.raw.txt`, `CHECK.raw.txt` | Exact lint and repository-check outputs, both exit 0. |
| `SHA256SUMS.txt` | SHA-256 values for the published Git blob bytes of the preceding files. Checkout line endings can differ on Windows; verify against `git show <handoff-SHA>:<path>`. |

No test fixture contains founder data. Runs used disposable `codely-beta*` directories, local ephemeral HTTP ports and synthetic tester credentials. Raw logs contain synthetic test email addresses and absolute local source paths, but no raw cookie or invitation secret. Do not import them into a participant store.

## Reproduction

On a clean checkout of the **exact application SHA**, with Node 20 or newer, run:

```text
node --test tests/beta-storage-faults.test.js tests/beta-http.test.js
node --test --test-concurrency=1
npm test
npm run lint
npm run check
```

This evidence was captured on Windows 11 Pro with Node `v26.14.0` and npm `11.21.3`. The focused run passed **3/3**, the full serial run passed **179/179**, the concurrent run passed **177/179**, lint passed, and `npm run check` reported 2,186 components, 57 categories, zero registry errors and 937 existing metadata-review warnings. The two concurrent failures were:

1. `tests/ai-eval.test.js:119` — Knowledge search average failed the `< 5 ms` assertion for 100 searches. The assertion prints no measured average; the reported test case duration was 687 ms. Preserve this as an open timing result.
2. `tests/core.test.js:26` — 50 searches of a synthetic 2,000-record registry took **994 ms**, exceeding the 750 ms budget. The reported test case duration was 1,074 ms.

The same two failures were reported before this evidence run. Serial success does not satisfy the concurrent performance gate. No budget or timeout was changed. The raw logs from the older run were not available; `FULL_CONCURRENT.raw.txt` is a fresh exact-SHA reproduction.

## Fault fixtures and observed integrity

`tests/beta-storage-faults.test.js` creates a synthetic marked beta store. It presents unsupported account envelopes with unknown version, wrong `accounts` field, null user entry and non-array `users`; both beta seeding and the JSON account adapter reject them, and account and marker bytes remain unchanged. It then starts local HTTP on an ephemeral port, signs in a synthetic tester, and injects failures into `fs.renameSync` (final `beta-sessions.json` replacement) and `fs.writeFileSync` (session temporary file). During the rename fault, `/healthz`, authenticated project GET, session lookup, login and logout return controlled 503 responses, the server remains listening, the previously committed session file is unchanged, and no temporary session file becomes authoritative. During the temporary-write fault, health and project access report 503 and committed bytes remain unchanged. After each fault is removed, health and authenticated project access recover. The failed logout does not claim durable revocation or silently discard the committed session.

`tests/beta-http.test.js` separately uses a controlled UTC clock to check closed registration, member-only access, individual expiration and the global cutoff. It does not test actual hosted restart or durable disk retention.

## Dependency and acceptance boundary

- The later published backend candidate `codex/beta-retention-fault-reacceptance` at `20dbe53eb4ebbca9a65d770f28055519518bde58` **descends from and already contains** `471a74c`. It adds atomic account rollback, operational monitoring, startup inspection and backup compatibility checks. Do not cherry-pick `471a74c` again. Independently review both exact application SHAs according to their stated scopes.
- Codex 02 frontend privacy/export and recovery changes require separate schema, ownership, save-status and rollback review. No frontend change is part of this source commit or this evidence package.
- The existing Render Free service has no verified persistent disk. Off-service encrypted backups, intended-host restart and feedback receipt have not been demonstrated. The separate Render proposal remains a proposal; no purchase or deployment was made.
- Codex 03 is unavailable. GPT-6 may analyze this package but this author does **not** grant independent acceptance. Follow the published `BETA_RETENTION_FAULT_REACCEPTANCE.md` and participant lifecycle matrix before any combined candidate is promoted. Beta activation and production remain **HOLD**.
