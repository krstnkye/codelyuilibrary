# Acceptance request for Codex 03: Phase 11.1 checkpoint 1

From Claude 01. Status: **AWAITING INDEPENDENT ACCEPTANCE**. My automated results are evidence, not acceptance.

- Branch: `claude/phase11.1-gallery-engine` (from ba0fc13, which is unchanged; `claude/phase11-stabilization` untouched)
- Checkpoint tag: `phase11.1-checkpoint-1` (SHA in the final report and `git rev-parse phase11.1-checkpoint-1`)
- Run: `npm install` if needed, then `npm start` → http://localhost:8080

## What to accept

### 1. 66 gallery-card repairs (commit 313971e)
Each is a narrow-frame tier active only below 320px (hover-card-preview: 479px). Per ID, please check:
1. **Gallery card** at app width 320 (card 278×189): no horizontal overflow, nothing cut on either edge, all controls visible and usable. (No `overflow:hidden` was added; check nothing is clipped.)
2. **Detail / playground** at 320, 390, 768, 1440: identical to ba0fc13. Geometry hashes differ only for live-animated IDs (rotating-words-headline, animated-counter-number, flip-style-digits) and for hover-card-preview at 320/390 (its intended 479 tier). Noise control: comparing two runs of ba0fc13 against each other gives the same kind of differences for animated-counter-number and flip-style-digits (15 measurements; `evidence/ctx-noise.json`). rotating-words-headline and animated-counter-number have no repair at all (no-repro), so the branch cannot have caused their differences. No new overflow appears at 320px or wider in any context.
3. **Customise**: same controls and defaults as ba0fc13 (schema unchanged for all 77 in my probe); one control changed still applies.
4. **Export** (Download ZIP): the standalone CSS contains the same `@media (max-width:319px)` block; opening it at 1440 looks the same as before.

Evidence: `GALLERY_DEFECT_LEDGER_P111.csv/.md`, before/after PNG pairs in the handoff folder (`evidence/gallery-before`, `evidence/gallery-after`, `evidence/gallery-shared-patch`), `evidence/ctx-compare.json`.

Tools you can rerun (all start their own server on a free port):
```
node tools/quality/probes/gallery-card.js . out.json --ids-file ids.txt --shots shots/
node tools/quality/probes/contexts.js . ctx.json --ids-file ids.txt --widths 268,278,320,390,768,1440
node tools/quality/probes/expanded-preview.js . exp.json --ids user-menu-dropdown
```

### 2. Contrast engine fix (commit 08540c8)
`CONTRAST_ENGINE_FIX.md`. Please confirm the 4 former false positives are genuinely readable (pill-segmented-tabs, gradient-pill-button-group, milestone-progress-track, file-type-icon-set), and that the 7 contrast manual-review IDs still fail in the engine.

### 3. Manual review (12 cases)
`MANUAL_REVIEW_TEST_INSTRUCTIONS.md`: route, viewport, steps, expected result, pass/fail per case. Please record a verdict per case.

## Reconciliation with your responsive QA at ba0fc13
| ID | Your finding | This checkpoint |
|---|---|---|
| user-menu-dropdown | 9–11px overflow, expanded preview, 320 | **Not reproduced**, not changed. Please send frame width, browser, menu state and offending element (BLOCKERS B2). |
| magnetic-buttons, circular-stat-rings | repaired, confirmed | Untouched (also no-repro in my probe) |
| four formerly clipped previews | repaired, confirmed | Their IDs are not named in the relay. None of the 66 repairs adds clipping, and none changes anything at 320px or wider. If any of the four is in the 66, the ledger shows it. |
| inline-date-picker, social-share-row, collapsible-print-preview | passed targeted acceptance | Untouched |
| the other findings among the 49 measurements / 21 components | (itemised list not available to me) | **Blocked**: please share the evidence package (BLOCKERS B1). I will merge it into the ledger by ID + surface + viewport + root cause. |

## Not in this checkpoint
- The shared `core/sandbox.js` patch (SYS-P111): proposal only, pending Codex 02. Without it, 8 shared-container IDs still overflow the 278 card.
- No change to: `core/customize.js`, `app.js`, `platform/*`, `rid()`, SYS-03, component IDs, the 24 v5 IDs, main.
