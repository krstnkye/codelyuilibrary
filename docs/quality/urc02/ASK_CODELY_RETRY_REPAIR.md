# URC-02 Ask Codely retry repair checkpoint

Branch: `codex/urc02-ask-retry-repair`, based on rejected application-health
candidate `6205fcf34413ac85b8f64fb91ae3a92aeb0b4d7a`. This is an isolated
repair candidate, not a promotion decision. Track B, main, beta and production
are unchanged.

## Change and contract

The selected historical **Try again** action now appends a visible, labeled
new user turn before it dispatches. The request ends with the selected
original prompt even after a later chat turn has completed. Earlier turns are
preserved. The button retains its own prompt; no global last-message value is
used. The server's assistant-final rejection, bounds, authentication and
authorization are unchanged.

Codex 03's published control at
`53a883c4f8b4eabdabef95faf745a5b0e33ed6a3` showed the prior request
ending in a later assistant answer and receiving HTTP 400. The portable
regression in `tests/e2e-ai-retry.js` derives from its focused synthetic
browser fixture. It tests interrupted-stream handling, a subsequent complete
response, and a historical retry of the original prompt.

## Local validation and known findings

- `npm ci --ignore-scripts`: passed, 10 packages installed, zero reported
  vulnerabilities.
- `node tests/e2e-ai-retry.js` with installed Chrome: 3/3 checks passed;
  observed prompt sequence was first, different, first again.
- `npm run lint`: passed, 542 files and 2,186 recipes.
- `npm run check`: passed, 2,186 components, 57 categories, zero registry
  errors, 937 documented review warnings, zero Knowledge Core warnings.
- `npm test`: one search performance budget failure under the parallel suite;
  no budget or assertion was changed. `node --test tests/core.test.js` passed
  19/19, including the same search budget in isolation.
- `node --test --test-concurrency=1`: 299/299 passed. The serial result
  distinguishes load-sensitive timing from the unchanged application logic;
  it does not erase the parallel-suite failure.
- `npm run e2e`: one known fixed-delay legacy-preview CSP timing assertion
  failed; the remaining browser assertions passed. The independent QA report
  for PR #9 separately records a readiness-based CSP probe passing. This
  repair does not change preview code or its assertion.

No full candidate or independent acceptance is claimed. Codex 03 must rerun
the focused retry sequence, protected-error states, browser regression and
exact-SHA release gates. A manual retry can still dispatch a second provider
request after an ambiguous network interruption; no server-side chat
idempotency guarantee is claimed. Codex 02 should review the frontend change
and own further chat UI behavior.
