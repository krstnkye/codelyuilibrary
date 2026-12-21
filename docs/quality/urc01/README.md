# URC-01 independent acceptance handoff

Decision: **Controlled beta NOT READY. Production HOLD.** Acceptance owner: Codex 03. Integration and frontend remediation owner: Codex 02. Beta infrastructure and account architecture owner: Codex 01. This branch changes independent QA and runbooks only.

## Candidate intake and coordination

Codex 02 should identify the published branch, full SHA, integration base, and affected release gates in the handoff. Indicate how the subscription patch, Claude 02 UX fixes, 2,186-ID registry, recovered creative/quality work and beta infrastructure are represented. List intentionally deferred features separately. We will evaluate the exact candidate with synthetic accounts, compare inventory fingerprints, and keep individual browser and export gates visible. No published URC-01 SHA was identifiable at this checkpoint. The older provisional branch served as a known-red calibration target.

The [preserved QA handoff](https://github.com/krstnkye/codelyuilibrary/tree/1713057d0ebdba45fae09ada563a1d9bf8dcfa2f/docs/quality/recovery-inventory) holds recovery refs, per-ID inventory, measured performance and the original/follow-up release matrices. Component and creative merges need to preserve the accepted 2,186 IDs and the three canonical detail fixes. The prior benchmark attributes roughly 61% of the decoded JS growth to eager recipe scripts. Keep loader optimization separate from this acceptance batch unless included in the release candidate.

## Run focused gates on a pinned checkout

Install the locked dependencies in an isolated checkout and set `CHROME_PATH` for an installed Chromium, or use Playwright's installed Chromium. The independent browser gate uses Node, Git, Playwright and `unzip`. Use a clean candidate worktree, without a local `.env` or founder data. The runner verifies the full Git SHA, allocates a temporary loopback server, creates synthetic accounts and closes the server at the end. Browser external requests are blocked. Beta infrastructure has its own contract suite and release-stage tests.

```bash
node --test qa/urc01/workflow-verdict.test.cjs
node qa/urc01/browser-gates.cjs "$candidate" "$full_sha" "$evidence_dir/browser-gates.json"
node /path/to/preserved/workflow-probe.cjs "$candidate" "$candidate" "$evidence_dir/workflow.json"
node qa/urc01/workflow-verdict.cjs "$evidence_dir/workflow.json" "$full_sha" > "$evidence_dir/workflow-verdict.json"
```

The verdict script consumes the preserved workflow probe format. A wrong revision is rejected. A product failure exits nonzero and remains distinct from a blocked probe. The workflow and theme/UX inventory scripts remain independent of the application CI.

| Check | What is required |
| --- | --- |
| Admin mobile | Real pagination with synthetic accounts and zero page-wide, search or pagination overflow at 320/360/390px. Keep the maintained 360px suite assertion. |
| Legacy preview | A real loaded iframe with an opaque sandbox and restrictive CSP directives. Wait for srcdoc readiness and inspect the iframe policy. |
| Subscription UX | No legacy pricing entry or Free component tier on the sampled paths. Run broader entitlement and route checks separately. |
| Copy/ZIP parity | After changing the known supported accent fixture, default customization copy and both HTML CSS and Tailwind ZIP preserve the changed color. |
| Create/workspace | The saved site appears in Projects and Dashboard, newly created projects avoid the spurious recovery banner, and the objective remains planning data when the HTML is rendered separately. |
| Export/Ask Codely | Compiled ZIP contains README, standalone HTML renders over HTTP, and local WordPress help cites the current UI. Review README usability, platform guidance and outbound links separately. |
| Canonical component URLs | All three legacy punctuation fixture IDs resolve via canonical details. Validate full inventory identity in the maintained registry reconciliation. |

These tests cover 11 focused gates. Full acceptance still requires syntax and repository tests, the exact revision's CI, theme and accessibility, broader sign-in and subscription, Creator reload/persistence, real beta session acceptance in authorized staging, invitation and expiry, cross-browser coverage where applicable, rollback and founder approval. See the prior matrix and extend with candidate-specific results.

## Calibration and synchronization
The independent [URC-01 candidate review](INDEPENDENT_URC01_d9b59e2.md) pins the published d9b59e2 SHA, resolved gates and outstanding founder evidence.
Independent source-level beta infrastructure acceptance for main is recorded in [the beta acceptance matrix delta](BETA_INFRASTRUCTURE_ACCEPTANCE.md). The beta expiry wording remains open and URC-01 regression is pending its exact integrated SHA.

- Old provisional `dbb15f6bb1a8803bf183bbde29c2e25215b6026e` yielded three expected failures and one pass in the focused browser suite. The extra admin check detected document-wide overflow even when local controls fit. The existing evidence-based workflow grader produced five failures and two passes against the same provisional SHA. Grader test fixtures pass 3/3.
- GitHub main and the clean Cloud local main both resolve to `b5ad3e8aa39175e673e88fc6126be33a44b7a572`. The beta recovery tests passed 7/7 on that exact main SHA. They cover synthetic invitation/account behavior and configuration, not deployment acceptance. Founder localhost was inaccessible.
- On the preceding main revision `87070551810d5fad41326635aa0caa3a2e3b5bcc`, [Linux and Windows passed and Chromium failed at Admin Console 360px](https://github.com/krstnkye/codelyuilibrary/actions/runs/50635326071). The subsequent revision changed coordination documents only. Its own [GitHub CI run](https://github.com/krstnkye/codelyuilibrary/actions/runs/50635471899) passed Windows, Linux and Chromium. The documentation-only update therefore did not change the code that failed on the preceding run. Preserve both outcomes and retest the 360px gate on the integrated candidate. The separate [synchronization proposal](https://github.com/krstnkye/codelyuilibrary/actions/runs/50631912524) remains at the known failing `8bc0073`.
