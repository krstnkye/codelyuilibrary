# URC-02 integrated application acceptance

**ACCEPTED** for Draft PR #13 at `adf30a8d3421a04548694cc9315dd1eb5c057bab` under the tested synthetic application scope. Production stays **HOLD**. [Draft PR #13](https://github.com/krstnkye/codelyuilibrary/pull/13)

## Reconciled source and ancestry

The fetched PR head and `codex/urc02-reconciled-retry` ref both resolve to the stated SHA. The detached checkout was clean. Its Git tree is `5b278b17151d5d7d3f7938e595e62b74ce510089`. Its only parent is the independently accepted PR #11 head `7d9a55a9a02171b610c9ff0ed0038c5a6176b60a`, which descends from `4ba8f7b60e8c15cb9631d25eb4acea6f146bfd49` and the original rejected `6205fcf34413ac85b8f64fb91ae3a92aeb0b4d7a`.

The exact-tree diff from PR #11 changes only `CODELY_MASTER_INTEGRATION_REGISTER.md`, `CODELY_PROGRESS.md`, `CODELY_TASK_OWNERSHIP.md`, and `docs/quality/urc02/URC02_RETRY_RECONCILIATION.md`. A tree comparison excluding precisely those four paths returned an empty diff. Application code, backend validator, test sources, dependencies, generated assets, and workflows are byte-identical. Codex 01’s formal record selects the revised PR #11 retry behavior. PR #12 at `a094308536a4ae1da324c55b3f28537cf4a98fe4` has merge base `6205fcf` with the candidate. Its head is outside the reconciled ancestry and its competing implementation is absent from the runtime tree. [Formal reconciliation](https://github.com/krstnkye/codelyuilibrary/blob/adf30a8d3421a04548694cc9315dd1eb5c057bab/docs/quality/urc02/URC02_RETRY_RECONCILIATION.md) · [Owner confirmation](https://github.com/krstnkye/codelyuilibrary/pull/13#issuecomment-8193286670)

## Independent execution on the exact SHA

Linux Cloud, clean detached checkout, locked dependencies, Node 24.22.3 and Chromium 156.0.8078.79. Tests ran on loopback with disposable synthetic storage, hosted providers disabled, and an allowlisted process environment. The unchanged rejected revision remained a preserved control. The original standalone results are in the [PR #11 report](../urc02/ASK_CODELY_RETRY_ACCEPTANCE_7d9a55a.md).

| Check | Exact-head result |
| --- | --- |
| Original HTTP 400 reproduction | 3/3. Retry submitted the original prompt after the intervening answer, and the response completed. |
| Expanded browser and authenticated endpoint | 32/32. Confirmed later history, repeated retry, early EOF, cancellation and re-retry, single-flight ownership during status lookup and streaming, and stale completion isolation after reset. Five malformed forms still received HTTP 400. The built-in registry route succeeded. |
| Browser gates | 4/4, including the loaded preview’s opaque sandbox and restrictive CSP, plus the admin layout, navigation and ZIP fixture. |
| Full verification | Unmodified repeat exited 0 with lint, repository checks, 301/301 units, loopback session health, 211/211 maintained browser assertions and 12/12 retry groups. The first run passed 301/301 units and 210/211 browser assertions. Google Fonts connection refusals made the final console-error assertion fail in an environment stripped of the Cloud proxy. A public font CSS request confirmed the environment difference. Restoring proxy and certificate settings while still excluding provider credentials resolved the failure. Both runs are preserved. |
| Registry | Passed with 2,186 components in 57 categories, zero errors and 113 motion-review metadata warnings. Static factory validation recorded zero errors and 937 broader warnings. |

At review, no GitHub check runs were published for `adf30a8`. PR #13 targets the PR #11 branch, while the usual pull-request workflow targets main. The separate Ubuntu, Windows and Chromium CI run for `7d9a55a` succeeded. This report binds acceptance to the fresh local run of `adf30a8`. [Parent CI](https://github.com/krstnkye/codelyuilibrary/actions/runs/52532935013)

Run from the clean candidate checkout. Set `CODELY_BETA=0`, `CODELY_AI_PROVIDER=none`, `CODELY_DATA_ENVIRONMENT=synthetic`, `CHROME_PATH` and disposable scratch. Restore the Cloud HTTP proxy and certificate environment settings for browser access to public fonts. The two QA evidence paths refer to the application-health and PR #11 evidence directories in the QA branch.

```sh
npm ci --offline --ignore-scripts --no-fund --no-audit --logs-max=0
node "$ORIGINAL_QA/retry-contract.cjs"
node "$PR11_QA/retry-expanded.cjs"
node "$ORIGINAL_QA/browser-gates.cjs" "$PWD" "$(git rev-parse HEAD)" "$QA_RUN_DIR/preview-gates.json"
npm run verify -- --browser
npm run qa:registry
```

## Defects, scope and release gates

- No remaining functional defect was reproduced in the accepted retry and preview scope. PR #12’s competing-send and cancel/retry failures remain classified against its superseded SHA.
- Hosted AI latency, billing and provider-side deduplication remain untested. An explicit retry after an ambiguous interruption may issue another provider request. The documented private beta uses demo AI. Hosted provider use would require authorized separate acceptance and accurate retry disclosures.
- Recovery remains limited to the same authenticated tab, including reload. Cross-tab and durable history remain outside acceptance.
- The 113 motion-review metadata warnings and 937 broader component review warnings remain review backlog. They count different review categories. Functional findings require their own reproduction evidence.
- Codex 01 owns promotion sequencing and operational evidence. Founder-localhost, intended-host and export-scope gates stay separate from this application verdict. Explicit founder approval is required before production or beta activation. Track B stays separate. The independently rejected 30-day lifecycle and blocked Render gate remain separate. The new same-revision synthetic restore passed 14/14 assertions. [Beta restore follow-up](BETA_30_DAY_RESTORE_FOLLOWUP_c33604a.md) [Controlled-beta gates](../urc01/CONTROLLED_BETA_GATES.md) · [30-day application report](BETA_30_DAY_APPLICATION_ACCEPTANCE_c33604a.md) · [Render report](RENDER_READINESS_c33604a.md)

[Checksummed evidence](evidence/urc02-adf30a8/SHA256SUMS)
