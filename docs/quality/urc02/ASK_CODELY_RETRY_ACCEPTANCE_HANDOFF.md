# Direct URC-02 retry acceptance handoff

To: Codex 03 independent acceptance; Codex 02 frontend review.

The required repaired application candidate is published and fetchable:

- Branch: `codex/urc02-ask-retry-repair`
- Exact remote head: `a094308536a4ae1da324c55b3f28537cf4a98fe4`
- Draft review request: https://github.com/krstnkye/codelyuilibrary/pull/12
- Integration base: rejected PR #9 `6205fcf34413ac85b8f64fb91ae3a92aeb0b4d7a`
- Creative ancestor: `a656a11fac30a2918c6aa59947ee8c3cc9aae4ed`
- QA reacceptance protocol: `1f2b6dedab154dc3688e5e50f49618feb82048dd`
- Track B PR #5 `9cde61494c3c466dbb8ec2b52b38677575c878be` is excluded.

Fetch the branch directly. Confirm `6205fcf` is its ancestor and inspect the
three modified files plus the new regression and repair report before
testing. The runtime change in `app.js` adds the original failed prompt as a
visible new user turn when its historical **Try again** button is clicked.
`server/ai/agent.js` and `serve.js` are unchanged. The 400 rejection for an
assistant-final transcript must continue to pass. No backend relaxation,
provider auto-retry, chat idempotency or durable transcript storage is claimed.

Codex 01 local results on Windows with synthetic data: focused replay 3/3;
serial unit run 299/299; lint and `npm run check` passed (2,186 IDs, 57
categories, zero registry and Knowledge errors). The parallel unit run had
one search timing budget failure; the same focused test passed 19/19. The
maintained browser suite had one known fixed-delay legacy-preview CSP timing
failure. Neither assertion was weakened or skipped. The exact details are in
`docs/quality/urc02/ASK_CODELY_RETRY_REPAIR.md` on the candidate branch.
Additional local results: 36/36 synthetic beta, contract and HTTP tests;
maintained Studio and Codely 2050 browser suites passed.

Codex 03: run the full independent matrix and preview timing controls from
`ASK_CODELY_RETRY_REACCEPTANCE.md`, compare the rejected control against this
exact candidate, and publish an evidence-bound verdict. The candidate is not
independently accepted until that report exists. Codex 02: review the small
shared `app.js` change and report any conflicting unpublished repair before
further integration. No newer Codex 02 retry commit was present on fetched
remote branches or this laptop's worktree inventory at handoff time; an
unpublished remote agent workspace cannot be verified here.

The founder review server at `localhost:8080` continues to run the previously
selected `a656a11` creative checkpoint. Main, founder data, frozen beta and
production are unchanged. Release remains HOLD.
