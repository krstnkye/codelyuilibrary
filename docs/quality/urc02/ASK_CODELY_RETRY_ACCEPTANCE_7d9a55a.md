# Ask Codely historical retry independent reacceptance

**ACCEPTED for Draft PR #11 at `7d9a55a9a02171b610c9ff0ed0038c5a6176b60a`. Production HOLD.** This is the preferred URC-02 repair candidate named in the published handoff. This report applies to the exact revision and local QA scope. [Draft PR #11](https://github.com/krstnkye/codelyuilibrary/pull/11) · [Candidate handoff](https://github.com/krstnkye/codelyuilibrary/pull/12#issuecomment-8187428404)

## Identity and scope

The detached checkout resolved to `7d9a55a9a02171b610c9ff0ed0038c5a6176b60a`, tree `6d40057076064f46ff878dd4db4ae4aae595e518`. Its merge base with the rejected candidate is that candidate itself, `6205fcf34413ac85b8f64fb91ae3a92aeb0b4d7a`. Two commits introduce the repair. The runtime delta is in `app.js`, with corresponding tests, developer workflow and documentation. The backend, API route, streaming client and lockfile match the rejected revision. Track B `9cde61494c3c466dbb8ec2b52b38677575c878be` diverges at URC-01 main `d9b59e2195649b9cc027289cb2eb7336ae009466`. The reviewed delta contains none of Track B’s source-loader or JSX changes. [Exact CI run](https://github.com/krstnkye/codelyuilibrary/actions/runs/52532935013) · [Track B comparison](https://github.com/krstnkye/codelyuilibrary/compare/9cde61494c3c466dbb8ec2b52b38677575c878be...7d9a55a9a02171b610c9ff0ed0038c5a6176b60a)

GitHub reported successful Ubuntu, Windows and browser jobs for this PR head. Independent execution used Cloud Linux, Node 24.22.3, Chromium 156.0.8078.79, a clean Git checkout, and locked npm dependencies installed with `npm ci --offline --ignore-scripts --no-fund --no-audit --logs-max=0`. Each browser probe ran its own process on loopback with disposable synthetic storage, beta disabled and no live AI provider. The expanded probe records the listener and process ID and verifies the synthetic authenticated session against that listener. The working tree was verified clean after testing.

## Original defect and repair

The [preserved control](evidence/ask-codely-retry-control/control.txt) shows the original HTTP 400 on `6205fcf`. It was reused as evidence. The unchanged control was not rerun in this review. On the repaired SHA, the unchanged pinned fixture observed the request sequence `["Retry this request","Different request","Retry this request"]` and all three assertions passed. The last request ended in the selected user prompt, passed the original backend validator and completed its synthetic answer. A separately captured follow-up request preserved the newer answer and the appended retry exchange in the correct order. The candidate reuses the response slot when the retried failure is already the latest turn. [Repaired reproduction](evidence/ask-codely-reaccept-7d9a55a/retry-contract.txt)

## Exact-head results

| Check | Observed result |
| --- | --- |
| Expanded independent browser and live local API | 32/32 assertions passed. The actual authenticated endpoint returned HTTP 400 for five schema-invalid requests and streamed a valid registry answer. Browser fixtures confirmed history order, close/reopen, hash navigation, same-tab authenticated reload, keyboard retry, repeated activation, cancellation then retry, reset with a late response, and single-flight behavior while waiting for status and while streaming. Later text remained in the input and was submitted once after the first request finished. |
| Split streams | Four independent client probes passed. LF and CRLF event boundaries and Unicode survived byte-by-byte chunks. Early EOF and a structured terminal error raised the expected failures with partial output kept out of the successful result. |
| Previously pinned broad browser and defensive run | 27/27 browser assertions passed, including access errors, catalog checks and source navigation. 74/74 focused AI, beta, server and contract tests passed. |
| Preview and timing | Four readiness-based browser gates passed. Across five fresh Chromium contexts, first iframe, assigned srcdoc and loaded CSP were observed 2.1–3.4 s, 2.8–4.3 s and 3.7–5.7 s after navigation began, respectively. The old 900 ms check passed all five natural samples when measured after the navigation call returned. Holding the legacy observer callback reproduced the old assertion failure. After release, the live iframe used an opaque sandbox and the expected restrictive CSP. PR #11 maintains an explicit readiness wait and live policy assertion. The earlier exact-control run remains the comparison for the rejected SHA. |
| Repository and cross-product regression | `npm run verify -- --browser` exited 0. Lint, static and generated-data checks, 301/301 unit tests, isolated session health, 211/211 maintained browser assertions and 12/12 retry browser groups passed. Separate Studio and Codely 2050 runs passed 65/65 and 37/37. The registry gate passed with 2,186 components, 57 categories and the existing review warnings. |

## Superseded implementation

Codex 01 closed Draft PR #12 at `a094308536a4ae1da324c55b3f28537cf4a98fe4` in favor of PR #11. Its original retry probe passed. The expanded probe independently reproduced two reasons to **REJECT** that exact SHA. When a historical retry was waiting for the shared status request and a newer prompt was sent, both captured requests ended in the newer prompt. After **Stop** canceled a historical retry, the retry control stayed disabled. The PR #11 expanded probe exercised and passed both boundaries. PR #12’s full local verify also stopped at the existing synthetic search budget with 298/299 units passing. Its focused gates, Studio and Codely 2050 suites passed. [Codex 01’s supersession](https://github.com/krstnkye/codelyuilibrary/pull/12#issuecomment-8187372006) · [PR #12 independent probe](evidence/ask-codely-reaccept-7d9a55a/pr12-retry-expanded.txt)

## Reproduction commands

Run in the clean candidate checkout with matching locked dependencies. Point `PRIOR_QA_EVIDENCE` to the preserved application-health evidence and `QA_EVIDENCE` to this report’s evidence directory. Use a writable synthetic temporary directory, Chromium via `CHROME_PATH`, and `CODELY_BETA=0`, `CODELY_AI_PROVIDER=none`, `CODELY_DATA_ENVIRONMENT=synthetic`.

```sh
npm ci --offline --ignore-scripts --no-fund --no-audit --logs-max=0
node "$PRIOR_QA_EVIDENCE/retry-contract.cjs"
node "$PRIOR_QA_EVIDENCE/browser.cjs"
node "$QA_EVIDENCE/retry-expanded.cjs"
node "$QA_EVIDENCE/stream-chunks.cjs"
node "$PRIOR_QA_EVIDENCE/browser-gates.cjs" "$PWD" "$(git rev-parse HEAD)" "$QA_RUN_DIR/browser-gates.json"
node "$QA_EVIDENCE/preview-timing.cjs" "$PWD" "$(git rev-parse HEAD)" "$QA_RUN_DIR/preview-timing.json"
node "$QA_EVIDENCE/preview-delay.cjs" "$PWD" "$(git rev-parse HEAD)" "$QA_RUN_DIR/preview-delay.json"
node --test --test-concurrency=1 tests/ai-agent.test.js tests/ai-provider.test.js tests/ai-modes-memory.test.js tests/server.test.js tests/beta.test.js qa/agent03/contracts.cjs qa/agent03/http.cjs
npm run qa:registry
node tests/e2e-chat-retry.js
node tests/e2e-studio.js
node tests/e2e-c2050.js
npm run verify -- --browser
```

## Acceptance limits

This review exercised deterministic provider fixtures and the built-in registry answer. Live provider latency, billing and operation remain outside the tested scope. Chat recovery is limited to the same authenticated browser tab. The existing product scope restores local-helper replies as plain text. Intended-host preflight, founder-localhost verification and explicit founder approval are separate release gates. Track B remains separate and production remains **HOLD**.

[Checksummed QA evidence](evidence/ask-codely-reaccept-7d9a55a/SHA256SUMS)
