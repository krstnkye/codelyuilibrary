# 30-day private beta application acceptance

**REJECTED for the full 30-day lifecycle as specified.** Isolated access-control and time-window checks passed on `c33604a6ccd0025806b481eef6cc2f1472ff31a0`. Restart-persistent sessions and a safe rollback remain unmet. External feedback retention remains unverified. Beta activation and production stay **HOLD**. [Pinned QA handoff](https://github.com/krstnkye/codelyuilibrary/blob/c33604a6ccd0025806b481eef6cc2f1472ff31a0/docs/beta/BETA_30_DAY_QA_HANDOFF.md) · [Pinned operations guide](https://github.com/krstnkye/codelyuilibrary/blob/c33604a6ccd0025806b481eef6cc2f1472ff31a0/docs/beta/BETA_DEPLOYMENT.md)

## Revisions and environment

Fetched `beta/private-preview-30day` at `c33604a6ccd0025806b481eef6cc2f1472ff31a0`. It descends from the frozen seven-day `adbbfdc7a5b5c47e5dce41cbd477d128757775a8` via preparation commit `75b6effb4ff689816f363c55c7537cdf21f8c007`. Verified both remote refs and ran clean detached checkouts. The test worker used Cloud Linux with Node 24.22.3, a two-CPU quota, dedicated loopback children, synthetic stores outside the application, generated test invites and provider disabled. No GitHub credential was available to the test children after clearing the inherited environment.

## Reproduction and results

| Check | Independent observation |
| --- | --- |
| Focused beta suite | 11/11. Seven-day and 30-day configuration, strict Z timestamps, invalid calendar dates, over-ceiling windows/extensions, invitation gates, revocation metadata and session versions passed. |
| Local beta preflight | 38/38 with explicit UTC timestamps and a generated synthetic invite. Sign-in, signed-out access boundaries, closed registration/admin, noindex and demo AI passed. |
| Local lifecycle | 53/54 probe observations. Before start returned 403. Exact start allowed sign-in. Both exact global end instants returned 410. The short tester lost access at its individual boundary while the 30-day tester could still authenticate. Invite removal disabled the account without deleting it and incremented the session version. Restart rejected old cookies, and reinvitation with a fresh code did not restore old credentials or cookies. Unsafe configuration and unmarked or founder-labeled synthetic fixtures were refused without changing their records. |
| Shutdown, termination and retention | Stopping the local child closed its listener. Same-directory restart preserved IDs, password hashes, profiles, session versions, owner-bound projects and workspaces. Signed-in sessions did not survive. The exact final cutoff closed the protected API and preserved records for archival. The QA harness removed its own scratch directories. Live data cleanup and retention authorization were outside scope. |
| Feedback | Confirmed the configured external link on startup, after restart and at the ended page. No submission was made. The application stores no beta feedback submission locally. External retention is **NOT TESTED**. |
| Rollback | Started frozen `adbbfdc` against a disposable copy of the post-revocation 30-day store. The expired seven-day window still returned 410. Startup rewrote the copied accounts from two rows to one, losing the retained revoked row and the active tester’s avatar. The source store was unaffected. The preservation assertion failed. |
| Empty-filesystem drill | With configuration preserved and a fresh directory, active invite seeding succeeded, but prior profile edits, revoked records, server project records and workspaces were absent. The external link remained configured. This was local simulation. |

The initial harness run inherited a GitHub token variable and beta startup correctly refused it. The clean rerun passed the focused tests. In an initial lifecycle fixture, workspace creation lacked required organization name and a seven-day clock jump also expired the long tester’s normal session. The corrected fixture supplied a valid workspace and reauthenticated the long tester to verify eligibility independently of session lifetime. The final report retains the negative rollback result. [Lifecycle reproduction](evidence/beta30-c33604a/lifecycle.txt)

## Timing investigation

The candidate passed 165/165 serial and 165/165 default concurrent tests in the credential-free environment. The frozen seven-day comparison passed 159/159 default concurrent. Lint and repository checks passed. The handoff reports two timing failures but does not include their exact assertions or raw measurements. I compared all three wall-clock test groups in the source: knowledge build and mean-search budget, 2,000-record registry build/search, and 2,200-record ranking search. Their test and search sources were byte-identical across the two revisions.

Each revision passed all three in the otherwise-idle single-CPU checks and the first bounded-load checks. With 20 synchronized CPU workers pinned to one core for the stressed diagnostic, the knowledge build exceeded its unchanged 15-second ceiling on both revisions, at 17,826 ms on the candidate and 18,265 ms on the frozen control. In a separate synchronized search-only run, the 50-query registry budget of 750 ms failed at 12,842 ms on the candidate and 12,811 ms on the frozen control. The 2,200-record ranking test passed both runs. The shared ranking case is recorded separately. The failing stress tests establish sensitivity to competing CPU work, with no candidate-specific regression or functional race shown by these samples. The original concurrent run’s precise cause remains unresolved without its raw log. The passing normal concurrent run establishes one observed run under the stated conditions. [Timing logs and manifest](evidence/beta30-c33604a/SHA256SUMS)

## Commands

Run the tracked candidate suites from its clean checkout with an empty environment except executable paths, scratch path and explicit synthetic configuration. Point `QA_EVIDENCE` at the evidence directory and `FROZEN_CHECKOUT` at the clean seven-day control. The lifecycle runner starts only its own loopback children and runs the maintained `tools/beta-preflight.js` against a synthetic seven-day fixture.

```sh
npm ci --offline --ignore-scripts --no-fund --no-audit --logs-max=0
node --test --test-concurrency=1 tests/beta.test.js tests/beta-http.test.js
npm run lint
npm run check
npm test -- --test-concurrency=1
npm test
(cd "$FROZEN_CHECKOUT" && npm test)
node "$QA_EVIDENCE/beta-lifecycle.cjs" "$FROZEN_CHECKOUT"
taskset -c 0 node "$QA_EVIDENCE/timing-load.cjs" 0
taskset -c 0 node "$QA_EVIDENCE/timing-load.cjs" 20
taskset -c 0 node "$QA_EVIDENCE/timing-load-synced.cjs" 20
taskset -c 0 node "$QA_EVIDENCE/timing-load-synced.cjs" 20 tests/core.test.js tests/search-intelligence.test.js
```

Run the timing commands from each checkout independently. The source tests and thresholds remained unchanged.

## Findings and owners

- **High, destructive in-place rollback.** Codex 01 should prevent booting the frozen runtime against a newer writable store and rehearse a backup, isolated restoration and revocation-preserving rollback. Repeat the preservation check before authorizing this operation.
- **Medium, restart session discontinuity.** Sessions lived in process memory. Codex 01 owns the decision to document and explicitly approve reauthentication as part of the beta contract or implement durable sessions with revocation tests.
- **Medium, environment-sensitive timing.** The unchanged benchmarks can fail under deliberate pressure on both branches. Codex 01 and QA should retain the budgets, preserve raw measurements from future failures and record the worker capacity and load when comparing revisions.
- **Open, external feedback and hosted retention.** The beta operator and feedback owner must verify an authorized synthetic submission and retention/backup. Render readiness is [separately blocked](RENDER_READINESS_c33604a.md).

[Checksummed local QA evidence](evidence/beta30-c33604a/SHA256SUMS)
