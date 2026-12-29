# Ask Codely historical retry reacceptance protocol

**Current verdict: BLOCKED on a published Codex 01 repair SHA. Production HOLD.** The authoritative rejection of `6205fcf34413ac85b8f64fb91ae3a92aeb0b4d7a` remains the [application health acceptance report](https://github.com/krstnkye/codelyuilibrary/blob/53a883c4f8b4eabdabef95faf745a5b0e33ed6a3/docs/quality/urc02/APPLICATION_HEALTH_ACCEPTANCE.md) and its [checksummed evidence](https://github.com/krstnkye/codelyuilibrary/tree/53a883c4f8b4eabdabef95faf745a5b0e33ed6a3/docs/quality/urc02/evidence/application-health-6205fcf). Draft PR #9 still points to the rejected SHA. The reconciliation branch is at the ownership checkpoint `3026102cf044212b58a3c01e854c230b4c888320`. Main is `d9b59e2195649b9cc027289cb2eb7336ae009466`. [PR #9](https://github.com/krstnkye/codelyuilibrary/pull/9) · [Reconciliation checkpoint](https://github.com/krstnkye/codelyuilibrary/commit/3026102cf044212b58a3c01e854c230b4c888320)

## Independent control checkpoint

The clean detached rejected checkout was rerun in Cloud Linux with synthetic loopback storage. The pinned retry probe exited 1 as expected. It captured the later assistant reply as the final turn and the candidate validator rejected the body with status 400. The four readiness-based browser gates exited 0, including the loaded preview sandbox and CSP check. The previously observed fixed-delay assertion failure remains in the original record. This focused run exercised loaded-frame readiness and did not measure the fixed-delay assertion again. No repair-candidate, persistence, concurrency or full-candidate regression result is available for this checkpoint. [New control run and preview snapshot](evidence/ask-codely-retry-control/SHA256SUMS)

## Candidate identity and isolation

1. Obtain Codex 01’s published PR or branch, full repair SHA and intended integration base. Fetch the advertised ref and main. Record the remote SHA, detached checkout SHA, Git tree, clean status, merge base with the rejected candidate, and whether the rejected candidate is an ancestor. If rebased or cherry-picked, map the commits and review the complete tree delta against `6205fcf34413ac85b8f64fb91ae3a92aeb0b4d7a`. A subject line or shortened SHA is insufficient.
2. Review application, backend, package/lockfile, generated-file and configuration changes. Verify that [Track B PR #5](https://github.com/krstnkye/codelyuilibrary/pull/5) at `9cde61494c3c466dbb8ec2b52b38677575c878be` and its source-loader and JSX changes are outside the intended candidate. Check ancestry and inspect the diff for selectively copied Track B changes. Escalate unexplained differences before issuing a verdict. Independently record required CI jobs and their exact head SHA or plan a fresh run when stale.
3. Use separate clean detached checkouts for control and repair and install each lockfile with `npm ci --ignore-scripts`. Start each from its verified checkout on loopback with a unique synthetic data directory and browser context, beta disabled and hosted providers disabled. Use local deterministic stream fixtures. Capture process startup command, PID, checkout SHA, loopback address, and session health for the process under test. Record browser/Node versions and redact cookies, keys and account records. Keep all probes and artifacts in QA-owned paths or disposable scratch.

## Targeted matrix

Run the same original reproduction on both SHAs where practical. Keep the prior fixture and expected bad result pinned. If a candidate changes selectors or event timing, record the smallest fixture adaptation and run its equivalent on both SHAs. Browser interception should supply deterministic output or transport failure. Pair captured retry bodies with the candidate’s actual validator and an authenticated local endpoint contract test.

| Case | Required observation on the repaired candidate |
| --- | --- |
| Original failure | Send unique prompt A and end the stream before completion. Send B and let it finish. Click A’s **Try again**. Control should reproduce a final assistant turn and validator 400. Repair should submit A as the final user turn and return a complete reply. Record request order, final role/content, validation status and the UI turn that receives the answer. |
| History | Capture the visible transcript before and after retry, then send C. Verify B and its completed reply remain unchanged, in order, without duplicates or lost messages. Check that the subsequent request contains the conversation context specified by the product with the correct current user prompt. A branch or position-based retry may have a different request context if documented. |
| Repeated and competing attempts | Retry A after a second interruption, then retry another failed historical turn. Rapidly activate the same retry control and overlap a retry with a newer send. Delay and release responses in both orders. Verify requests remain bound to their target turns and stale completions cannot overwrite another result. If only one request is supported, assert the documented queue, refusal or cancellation behavior. Record request counts. |
| Cancellation and reset | Stop a historical retry mid-stream, then retry it successfully. Start a retry and activate **New chat** before any delayed response completes. Verify cancellation is reflected in the UI, older completions cannot enter the new conversation, and canceled partial output is not promoted to a completed assistant turn. |
| Streaming and failure | Use deterministic fixtures for LF and CRLF, split event boundaries and split UTF-8, text deltas, and a successful terminal event. Repeat with early EOF and structured error. Assert correct assembly, error display, retry availability, and a clean successful result after recovery. |
| Persistence and account boundary | Check close/reopen, route navigation and reload, then new tab/session and synthetic account switch where supported. Record which transcript and retry state the product promises to persist. Verify promised state and check for stale pending work, duplication and cross-account residue. Mark unsupported transcript durability as a limitation, with the observed reset behavior. |
| Backend validation | Exercise the existing validator and authenticated route with ordinary schema-invalid fixtures, including an assistant-final sequence, empty array, blank final prompt and invalid role or field type. Confirm the expected 400 contract and that validation rejects the request before provider work. Confirm valid A and valid later C requests pass validation with their intended final user messages. |
| Regression and UI | Exercise normal first send, normal latest-turn retry, local no-provider behavior, existing permission and error states, and source-card navigation. Inspect the retry control and status at 360 px, with keyboard operation and supported themes. |

## Run order and preview timing

Use the candidate’s current test inventory. At minimum run the exact-head targeted matrix, followed by these repository commands where present. Record replacements if a suite moved. Run the full verification command after targeted checks even if those checks pass. Run the developer workflow only from the test checkout and verify the checkout SHA remains the intended one.

```sh
npm ci --ignore-scripts
node --test --test-concurrency=1 tests/ai-agent.test.js tests/ai-provider.test.js tests/ai-modes-memory.test.js tests/server.test.js
node --test --test-concurrency=1 tests/beta.test.js qa/agent03/contracts.cjs qa/agent03/http.cjs
node "$PRIOR_QA_EVIDENCE/retry-contract.cjs"
node "$PRIOR_QA_EVIDENCE/browser-gates.cjs" "$PWD" "$(git rev-parse HEAD)" "$QA_RUN_DIR/browser-gates.json"
npm run verify -- --browser
npm run qa:registry
node tests/e2e-studio.js
node tests/e2e-c2050.js
```

Set `PRIOR_QA_EVIDENCE` to the immutable evidence directory linked above and `QA_RUN_DIR` to a fresh writable scratch path. Set `CODELY_DATA_ENVIRONMENT=synthetic`, `CODELY_AI_PROVIDER=none`, `CODELY_BETA=0`, and `CHROME_PATH`. The pinned retry fixture uses a Linux /dev/shm scratch directory. Inspect local fixture settings before each invocation. Where the candidate touches shared state, exports, or navigation, include the relevant independent workflow and export probes alongside the maintained full suite.

Preserve the existing fixed-delay legacy preview CSP assertion and report its first run separately. On both revisions, capture the timing from category navigation to first iframe, assigned `srcdoc`, and loaded CSP meta tag over at least five fresh contexts. Read the actual sandbox and CSP after readiness, including opaque origin and the existing network/form restrictions. Run the timing controls under the same browser and worker conditions and repeat the unmodified maintained suite serially if it fails. Distinguish a late compliant frame from a missing or incorrect policy after readiness. A genuinely weakened sandbox or CSP blocks acceptance. Report every observed failure and rerun.

## Independent report and verdict

Publish a new QA-only report after a candidate arrives. Include exact SHA and source link, ancestry and diff, CI and running-process identity, reproduction evidence on both SHAs, each command with exit status and results, preview timing and repeat outcomes, untested scope and limitations, and one verdict. Bind evidence to the SHA with a manifest and preserve the previous report and evidence. A changed candidate requires a fresh independent verdict.

- **ACCEPTED** when the original workflow and targeted matrix pass, backend validation holds, preview isolation is verified, and full candidate regression is complete with no unresolved material failures.
- **CONDITIONALLY ACCEPTED** only for a named, nonblocking limitation supported by completed mandatory checks. Document the excluded scope and its owner.
- **REJECTED** for a reproduced material failure in a required workflow, validation contract, data boundary or regression gate.
- **BLOCKED** when the published SHA, necessary access, or mandatory evidence is unavailable. Record the missing item and distinguish unrun checks from failures.

An app acceptance applies to the tested revision and scope. Production remains **HOLD** pending the next acceptance gate and explicit founder approval.
