# URC-02 independent application health acceptance

**HOLD for Codex 01 and the founder.** Draft PR #9 at `6205fcf34413ac85b8f64fb91ae3a92aeb0b4d7a` is **REJECTED** for the full application-health and integration scope. The Ask Codely retry failure is reproducible on this exact head. Track B remains on a divergent branch. The prior URC-01 technical acceptance and controlled-beta decision are unchanged. [Application health PR](https://github.com/krstnkye/codelyuilibrary/pull/9) · [Controlled-beta decision gates](../urc01/CONTROLLED_BETA_GATES.md)

## Published revisions

| Revision | Decision |
| --- | --- |
| URC-01 main `d9b59e2195649b9cc027289cb2eb7336ae009466` | **ACCEPTED** for the preserved technical scope. GitHub main was verified at this exact SHA. |
| URC-02 rehearsal `383b1021d38a4c8b1b70f4e53a1ec69be3e7187a` | **REJECTED** for promotion in the prior independent review. |
| Recovery `2f4df72854858b0dbd02a9be4e6fc245d6016a8f` | **ACCEPTED** for the previously tested quiescent synthetic Linux file-store recovery. |
| Track B PR #5 `9cde61494c3c466dbb8ec2b52b38677575c878be` | **CONDITIONALLY ACCEPTED** for its previously tested scope. Its merge base with PR #9 is URC-01 main. |
| Creative repair PR #6 `fdc441543546bd3b094d34d6aa7edf4c8940df5c` | **ACCEPTED** for the previously tested targeted repairs. |
| Creative integration PR #7 `08e79487d76d65ce4f56cdde5600c095fa9f1114` | **ACCEPTED** for the previously tested creative scope. |
| Combined creative PR #8 `a656a11fac30a2918c6aa59947ee8c3cc9aae4ed` | **CONDITIONALLY ACCEPTED** for its independently tested creative scope. PR #9 descends from it and changes app code. |
| Application health PR #9 `6205fcf34413ac85b8f64fb91ae3a92aeb0b4d7a` | **REJECTED** for full candidate acceptance. Scoped checks are below. |
| Ownership PR #10 `10f6ebeb0f7783ba05a6a531a52f0bf6fc9fc692` | **NOT TESTED** as an app. The PR file list contains only `CODELY_PROGRESS.md` and `CODELY_TASK_OWNERSHIP.md`. |
| Reconciled Track B and creative candidate | **BLOCKED** pending a published combined SHA. |

Historical Genome, Codely 2050 and Phase 11.1 references keep their exact-revision decisions and limitations in the [creative follow-up report](CREATIVE_FOLLOWUP_ACCEPTANCE.md). No prior decision was applied to changed application code.

The detached PR #9 checkout matched the published head and was clean before and after testing. Its lockfile was byte-identical to PR #8. The runtime reused those locked dependencies, and a separate clean offline `npm ci --ignore-scripts` installed the 10 packages from the same lock. Local execution used Cloud Linux, Node 24.22.3, Chromium 156.0.8078.79, disposable loopback file stores and synthetic users. The checkout had no local `.env` and required no unpublished implementation files for the tested workflows. GitHub separately recorded exact-head Ubuntu, Windows and browser passes. [Exact-SHA CI](https://github.com/krstnkye/codelyuilibrary/actions/runs/52464555293) · [Divergence from Track B](https://github.com/krstnkye/codelyuilibrary/compare/9cde61494c3c466dbb8ec2b52b38677575c878be...6205fcf34413ac85b8f64fb91ae3a92aeb0b4d7a)

## Finding for Codex 02 and Codex 01

**Medium, supported Ask Codely failure recovery.** Send “Retry this request” and let the local fixture close its stream before completion. Leave that retry available. Send “Different request” and let it complete. Click the first turn’s **Try again**. The captured POST still ends with `{"role":"assistant","content":"QA answer for Different request"}`. The candidate’s own input validator rejects the captured body with HTTP status 400, “The last message must be from the user.” An earlier probe with a permissive mock also showed that the original request was never resent as the final user message. This finding covers the ordinary UI sequence using synthetic content. It does not depend on a paid provider. Codex 02 owns the UI behavior and Codex 01 owns the API contract. Acceptance requires a fresh SHA and a repeat of this sequence that observes the original prompt as the final user turn and receives a successful answer. [Focused evidence](evidence/application-health-6205fcf/retry-contract.txt) · [General browser probe](evidence/application-health-6205fcf/browser.txt)

## Exact-head evidence

| Gate | Result |
| --- | --- |
| Reproducibility and inventory | 299/299 repository tests. Lint, static checks and registry gate passed. The registry exposed 2,186 components in 57 categories with zero validation errors and 937 review warnings. |
| Catalog and route accessibility | The Systeme.io query showed 24 cards initially, then 120 distinct component destinations with the 2,186 total reported. The depth survived reload and list layout worked. All six repaired routes exposed one level-one heading and fit at 360 and 1440 px in Chromium’s accessibility tree. The held-out relevance set passed 12/12. |
| Catalog search timing | Eight-query, nine-pass sample measured a 165.6 ms warm median on PR #8 and 12.6 ms on PR #9. Cold samples were 318.6 ms and 281.8 ms. The measurement was taken on a shared worker, outside a production benchmark. Broad results still include 1,150 matches for “responsive navigation.” |
| Ask Codely | CRLF completion, interruption handling, status and request permission denial, Stop, fresh-chat isolation, and a source card opening its component passed in the synthetic browser fixture. Older-message retry failed. |
| Defensive contracts | 36/36 beta, HTTP and contract assertions. The full unit run also exercised session invalidation and renewal, request throttling, provider error handling, input validation and file-store failure handling. This scope covers maintained fixture contracts and local Chromium behavior. |
| URC-01 and cross-product regressions | Initial maintained browser run passed 209/210 and the unmodified repeat passed 210/210. The fixed-delay legacy preview CSP assertion failed. The readiness-based independent probe passed all four checks, including the loaded iframe’s opaque sandbox and restrictive CSP. Maintained browser evidence includes Creator draft recovery, account copy reopen, local-versus-account state, 360 px admin controls, preview and export, and Agent Pack manifest/archive agreement. |
| Studio, Design Genome and Codely 2050 | Studio passed 65/65 and Codely 2050 passed 37/37, including three named standalone downloads and Playground handoff. The unit suite exercised Design Genome contracts. Concept previews and prompt/config outputs retain their declared scope. |
| Route smoke sweep | 99/100 samples across 50 member routes and two widths passed the one-heading, content, overflow and local-error smoke conditions. One 360 px Showcase sample included duplicate DOM heading content during the sweep. The isolated comparison found one DOM and accessible level-one heading at both widths on PR #8 and PR #9. The sweep observation remains recorded and was not reproduced in isolation. |

The older file-store recovery acceptance still applies to its exact recovery SHA. Hosted AI, PostgreSQL unavailability and two-instance operation, real-data migration, intended-host preflight, founder-session verification, other assistive-technology combinations and multipage direct-file release scope remain outside this run. The earlier direct-file and HTTP findings are in the [operational gates](../urc01/CONTROLLED_BETA_GATES.md). Major integration requires the corrected retry workflow and exact-SHA acceptance of the reconciled candidate. Production stays **HOLD**.

## Reproduce in a disposable environment

Run from a clean checkout of PR #9. Use a short writable temporary directory, Node 24 and local Chromium. Set `CODELY_DATA_ENVIRONMENT=synthetic`, `CODELY_AI_PROVIDER=none`, `CODELY_BETA=0`, and `CHROME_PATH`. The tracked QA probes can be run by absolute path from the candidate checkout after reviewing their synthetic inputs. Set `QA_EVIDENCE_DIR` to the evidence directory from this QA revision.

```sh
npm ci --ignore-scripts
npm test
npm run lint
npm run check
npm run qa:registry
node --test --test-concurrency=1 tests/beta.test.js qa/agent03/contracts.cjs qa/agent03/http.cjs
node qa/agent03/search-heldout-acceptance.cjs
node tests/e2e.js
node tests/e2e-studio.js
node tests/e2e-c2050.js
node "$QA_EVIDENCE_DIR/browser.cjs"
node "$QA_EVIDENCE_DIR/retry-contract.cjs"
node "$QA_EVIDENCE_DIR/route-sweep.cjs"
node "$QA_EVIDENCE_DIR/browser-gates.cjs" "$PWD" "$(git rev-parse HEAD)" /tmp/codely-application-health-gates.json
```

[Checksummed evidence](evidence/application-health-6205fcf/SHA256SUMS)
