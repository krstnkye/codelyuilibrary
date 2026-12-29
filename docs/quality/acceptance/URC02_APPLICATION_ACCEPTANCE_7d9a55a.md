# URC-02 application acceptance

**BLOCKED for the integrated application.** The tested Draft PR #11 repair `7d9a55a9a02171b610c9ff0ed0038c5a6176b60a` remains **ACCEPTED** for its exact standalone scope. No Codex 01-confirmed final reconciled SHA was published in the refs, comments or reviews checked. [Draft PR #11](https://github.com/krstnkye/codelyuilibrary/pull/11) · [Existing independent acceptance](../urc02/ASK_CODELY_RETRY_ACCEPTANCE_7d9a55a.md)

- GitHub compare reports `7d9a55a9a02171b610c9ff0ed0038c5a6176b60a` one commit ahead of `4ba8f7b60e8c15cb9631d25eb4acea6f146bfd49`, which is its direct parent. Both descend from rejected `6205fcf34413ac85b8f64fb91ae3a92aeb0b4d7a`. [Exact comparison](https://github.com/krstnkye/codelyuilibrary/compare/4ba8f7b60e8c15cb9631d25eb4acea6f146bfd49...7d9a55a9a02171b610c9ff0ed0038c5a6176b60a)
- Codex 01 selected the earlier revision of PR #11 and closed PR #12. PR #12 at `a094308536a4ae1da324c55b3f28537cf4a98fe4` remains a separate branch. Codex 02 changed the retry policy at `7d9a55a` and requested review of the overlap. The branches remain divergent, and main is `d9b59e2195649b9cc027289cb2eb7336ae009466`. [Earlier selection](https://github.com/krstnkye/codelyuilibrary/pull/11#issuecomment-8187370585) · [Updated candidate handoff](https://github.com/krstnkye/codelyuilibrary/pull/12#issuecomment-8187428404)

## Test commands and results

The saved exact-head protocol run includes `node "$PRIOR_QA_EVIDENCE/retry-contract.cjs"`, the expanded browser and stream probes, the loaded-preview gates and delayed-observer control, focused `node --test` contracts, and `npm run verify -- --browser`. The full independent run passed 301/301 units, 211/211 browser assertions and 12/12 retry groups. The expanded browser probe passed 32/32. Historical retry sent the original user turn, kept the newer exchange in order, and held request ownership through status lookup, streaming, cancellation and reset. Malformed input still returned 400. The delayed preview control reproduced the old timing assertion failure, then verified the live iframe sandbox and CSP once loaded. [Full command list and checksummed evidence](../urc02/ASK_CODELY_RETRY_ACCEPTANCE_7d9a55a.md)

This review reran the pinned original reproduction in the clean `7d9a55a` checkout with disposable synthetic data, Chromium, and hosted AI disabled. The probe again passed 3/3 and submitted the original, newer, and original prompts in that order. The unchanged rejected commit was preserved as the recorded control. [Fresh spot check](evidence/beta30-c33604a/urc02-spot.txt)

## Defects, limitations and required action

The original HTTP 400 was a material workflow failure on `6205fcf`. Parallel dispatch of the later prompt and cancellation without an available retry were material defects on the superseded PR #12. The independently tested PR #11 revision passed those reproductions. Hosted provider operation and billing were outside scope, and there were no paid calls. Authenticated-tab recovery was verified in the same tab. Cross-tab and durable history remain outside that contract.

Codex 01 owns the exact final reconciliation decision. Confirm the intended application SHA and selected implementation. Codex 03 owns independent validation on any changed candidate. Keep Track B separate. Production stays **HOLD**.
