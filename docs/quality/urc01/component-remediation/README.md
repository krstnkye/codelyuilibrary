# URC-01 component pilot remediation (Claude 02)

Branch `claude/claude02-component-quality-remediation`, based on the accepted URC-01 candidate `d9b59e2`. Findings come from Codex 03's certification pilot, QA checkpoint `4bceaf8` (`docs/quality/urc01/component-certification/` on `qa/agent03-urc01-acceptance`). The candidate itself is unchanged. This branch is for review and independent acceptance by Codex 03.

Component IDs, recipe names, categories, configuration and export shapes are unchanged. Only the recipe source of the IDs below and their generated entries changed.

## Results

| ID | Finding (d9b59e2) | Change | After |
| --- | --- | --- | --- |
| `definition-tooltip` | 17px overflow in the 340px detail iframe; 357 > 320 isolated | At ≤480px the tooltip is placed from the paragraph's left edge, keeps the term's line as its vertical anchor and is capped at 280px. Desktop placement is unchanged. | No overflow at 320–1440. Root 292px wide at 390, 453px at 1440. Open state shown in `evidence/definition-tooltip-320-open-standalone.png` |
| `social-share-row` | X button white on `#1da1f2` 2.83:1 | X `#0f1419` (18.5:1, current X brand ink) with a subtle inset ring so it reads on dark stages. Facebook `#1877f2` 4.23:1 → `#0866ff` 4.82:1. Label `#888` 4.25:1 → `#9b9ea3`. `aria-label` per purpose ("Share on Facebook", "Share on X", "Share on LinkedIn", "Copy link"), `type="button"`, lime focus ring. | 0 low-contrast samples in all three detail profiles |
| `inline-date-picker` | Disabled past dates 1.89:1 (heuristic) | Colours unchanged. Past dates now use `aria-disabled` instead of `disabled` (see below). | Contrast heuristic still lists past dates. Arrow keys keep focus; past months keep a tab stop |
| `dot-grid-pattern-background` | Empty preview: root 0px wide | `width:100%` on `.cl-dotbg` | 292px at 390, 790px at 1440 |
| `frosted-glass-plan-card` | 350 > 320, 370 > 360 isolated | ≤480px: background padding 28/20px, card `width:auto` | No overflow; desktop unchanged |
| `six-digit-verification-entry` | 350 > 320, 370 > 360 isolated | Digit boxes flex up to 44px and may shrink; ≤400px card padding 24/16px, gap 6px | No overflow; desktop digits ~42px |
| `metric-dashboard-row` | 332 > 320 isolated | ≤480px cards wrap at a 140px basis instead of squeezing three per line | No overflow; one metric per line at 320 |

Engine run on the 12 pilot IDs at `fd218a9`: **11 pass, 1 flagged** (the date-picker contrast heuristic). It was 5 pass, 7 flagged at `d9b59e2` (reproduced here before editing). `npm run verify`: 250/250 tests, check 0 errors, HTTP smoke passed.

## Disabled-date contrast: not treated as a defect

The 1.89:1 pairs (`#4A5257` on `#22272B`) are past dates that cannot be chosen. WCAG 1.4.3 exempts text in inactive user interface components, so this is not a conformance failure. Active dates are `#F5F5F0` on `#22272B` (about 13:1), and the focus ring is lime `#B9F36B`. The colour was left as it is pending Codex 03's view.

Testing it surfaced a real keyboard defect. Past dates were `disabled` buttons, which cannot take focus. ArrowLeft from today moved the roving tab stop onto a disabled button, and focus fell back to `<body>`. In any fully past month the only `tabindex=0` day was disabled, so Tab skipped the grid. Past dates are now `aria-disabled="true"`, which keeps them focusable as the date-picker pattern expects. Click and Enter do nothing on them. Verified in Chromium: ArrowLeft from the 21st focuses the 20th, and after "Previous month" Tab reaches day 1.

Suggested heuristic change for Codex 03: skip `[aria-disabled=true]` and `:disabled` controls in the text-contrast check, or report them as informational.

## For Codex 02 (shared runtime and generators, not changed here)

1. **Generated data drift at d9b59e2.** `npm run components:export` changes 144 `data/runtime-index.js` entries (`_responsive`, `_reducedMotion`, `_tags`), every chunk's CSS (the committed chunks lack the reduced-motion fallbacks present in source) and `component-inventory.csv` / `component-registry.json`. Codex 02 owns the full regeneration, so this branch splices in only the 7 changed IDs. The full regeneration is a shared export change and needs the dependency-scoped browser matrix.
2. **Preview stage collapses blocks with no intrinsic width.** This explains the Dot Grid finding. Any recipe whose root is an empty block (patterns, backgrounds, dividers) renders 0px wide in the centred stage. Fixed per recipe here. A stage-level rule would be broader and is Codex 02's call.
3. **Size containment collapses in the stage.** The first tooltip attempt used `container-type:inline-size`, which made the root 0px wide in the detail iframe but not in the isolated engine profile. Use media queries in recipes, or give the root a definite width.

## Open, not changed

- `definition-tooltip`: a CSS-only tooltip cannot be dismissed with Escape (WCAG 1.4.13). Adding JS would change its declared frameworks, so that is left for an owner decision.
- `inline-date-picker`: `role="grid"` has no `row`/`gridcell` children. A `group` or full grid structure needs a screen-reader pass.

## Evidence

`evidence/` (checksums in `SHA256SUMS`): Codex 03's HTTP detail sample re-run at `fd218a9` (390 Light, 390 Midnight, 1440 Dark), the 12-ID engine summary and report, and screenshots. Reproduce with the commands in Codex 03's certification README, using this branch's HEAD as the candidate SHA.
