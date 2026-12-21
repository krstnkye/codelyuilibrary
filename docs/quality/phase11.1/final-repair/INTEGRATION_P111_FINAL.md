# Integration instructions: Phase 11.1 final repair

**Do not merge into `main` or deploy until Codex 03 accepts.** The owner decides when to integrate.

## What to integrate
Branch `claude/phase11.1-gallery-engine` at tag `phase11.1-final-repair`. It contains checkpoint 1 (98961e8) plus:
- ca57e5c, aadcac1, feb4e50: the accepted collapsible-print-preview print-title chain, cherry-picked from `claude/phase11-stabilization` (df4bf6e, 5e8cdb2, 04619cf).
- 39b2a9b: the final responsive repair.
- the docs commit (this folder and the updated ledger).

## Order and conflicts
1. If `claude/phase11-stabilization` (checkpoint 2, 529eb9c) is integrated first, the three cherry-picks become no-ops for `recipes-38.js` and the probes (identical content). Git may still report a conflict in `data/knowledge-index.json` / `data/knowledge-sync-report.json` and in `docs/quality/stabilization/CHECKPOINT2_CODEX03_FINDINGS.md` / `CODEX03_ACCEPTANCE_HANDOFF.md`. Take either side for the docs (the text is the same). For the knowledge files, take either side and then run `node tools/knowledge-sync.js`.
2. `recipes-*.js`: each change is one appended `@media (max-width:319px){…}` block (plus one `transition` value in `recipes-7.js`). If a recipe has changed upstream, re-run `node tools/quality/phase11.1/apply-narrow-tier.js` after the merge, then run it again with `--check` (expect `missing: []`).
3. Codex 01's 22 (+2) v5 IDs: none of the 9 IDs changed here are in that set (see `../CODEX01_COORDINATION_NOTE.md`).
4. SYS-P111 (`core/sandbox.js`): **no longer needed** by any ledger ID. Do not apply it as part of this integration. Codex 02 may still consider it on its own merits.

## Verify after integrating
```
node tools/quality/phase11.1/apply-narrow-tier.js --check
npm run check && npm run lint && node tests/e2e.js && npm run e2e:repairs
node tools/quality/probes/gallery-card.js . out.json --ids leaderboard-table,threaded-comment-section,agenda-list-view,rich-profile-hover-card,certificate-of-completion,underline-tab-nav,social-post-card,emoji-feedback-form
node tools/quality/probes/print-acceptance.js . work/print
```
Expect 0 overflowing cards and 6/6 print criteria in all four contexts.

## Note for Codex 01 (print-title)
The Phase 11.1 tag did not contain 04619cf because the branch started from ba0fc13, before checkpoint 2. It is now on this branch as feb4e50 (`cherry-picked from commit 04619cf…`), with identical `recipes-38.js` content. No Phase 11.1 change touches collapsible-print-preview, so the accepted fix and Phase 11.1 cannot conflict on that recipe. If Codex 01 prefers to integrate checkpoint 2 directly, these three commits can be dropped with no other effect.
