# Workstream B: layered-colour contrast, by paint order (commit 08540c8)

## Defect
The old probe found a text's background by walking up the DOM ancestors to the first non-transparent `background-color`. That is wrong whenever the visible background is painted by something that is not an ancestor: a sibling indicator positioned under the label, a `::before` badge, a translucent layer, a gradient. It produced 4 false positives in the library (pill-segmented-tabs, gradient-pill-button-group, milestone-progress-track, file-type-icon-set). It could also pass text that really fails.

## Fix (`tools/quality/lib/page-probe.js`)
- Sample points inside the text's own line boxes and use `document.elementsFromPoint` there, under a temporary `*{pointer-events:auto!important}` style (removed afterwards; the test checks this) so non-interactive layers are hit too.
- Composite the stack bottom-up: background colour alpha × the element's effective opacity.
- `::before/::after` boxes are rebuilt from their used pixel offsets. One at z-index < 0 is composited. A visible one at z-index ≥ 0 over the point makes the result **indeterminate**.
- Gradients are judged by their worst solid colour stop. Background images, filters, blend modes and translucent gradients make the result **indeterminate**: never a pass.
- Threshold unchanged (3:1 large / UI, as before). `engine.js` reports `indeterminate` and `indeterminateSamples`. The status logic is unchanged.

## Tests (`tests/quality-contrast.test.js`, fixtures in `tests/fixtures/quality/contrast-fixtures.js`)
11 fixtures, run in Chrome via Playwright (skipped if no browser):

| Fixture | Truth | Old walk | New |
|---|---|---|---|
| sibling-indicator-ink-on-lime | pass | fail 1.19 (false positive) | pass |
| label-outside-coloured-dot | pass | fail 1.19 (false positive) | pass |
| badge-layer-under-label | pass | fail 1.19 (false positive) | pass |
| solid-gradient-indicator-all-stops-pass | pass | fail 1.19 (false positive) | pass |
| pseudo-badge-under-label | pass | fail 1.19 (false positive) | pass |
| pale-label-on-pseudo-badge | fail | pass (false negative) | fail 2.08 |
| grey-on-white-ancestor | fail | fail 1.54 | fail 1.54 |
| pale-label-on-lime-indicator | fail | pass (false negative) | fail 1.19 |
| gradient-with-a-failing-stop | fail | pass (false negative) | fail 1.14 |
| grey-on-translucent-layer | fail | not measured | fail 1.71 |
| text-over-image | indeterminate | not measured | indeterminate |

Old: 1 of 11 right. New: 11 of 11.

## Library result (engine, fresh output folder)
- The 4 false positives now **pass**: pill-segmented-tabs, gradient-pill-button-group, milestone-progress-track, file-type-icon-set.
- True positives are kept. The 7 manual-review contrast IDs still **fail** with the same ratios: numbered-step-card 1.35, size-and-colour-picker 2.4, inline-date-picker / date-range-picker / appointment-time-slot-picker 1.89, logo-strip-with-caption 2.47, logo-marquee 2.63.
- The Phase 11 keyboard and print probes and their tests are unchanged and pass.
- Note: `engine.js --out` resumes from existing results. Always use a fresh folder when comparing.
