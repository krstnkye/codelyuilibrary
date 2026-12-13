# Codely component expansion progress

| Date | Batch | Candidates | Approved | Held back | Library total | Commit | Agent 03 acceptance |
|---|---|---|---|---|---|---|---|
| 2026-12-13 | Recovery of earlier Claude work (recipes-23..36, from `a551793`) | 429 | 280 | 149 | 809 → 1,089 | `f28aaf0` | requested |
| 2026-12-13 | Reduced-motion fallbacks (existing + new) | 268 records | 268 fixed | 40 JS-motion records open | 1,089 | `1e8d20b` | requested |
| 2026-12-13 | Six flagged motion records | 6 | 6 fixed | none | 1,089 | `9e8fa9a` | Agent 03 test: 4/6 pass, 2 blocked by assertion (below) |

## Separate counts (current)

| Kind | Count |
|---|---|
| Unique approved components | 1,089 |
| Registered variants | 0 (46 "II/III" variants held back until the registry can record variants) |
| Page templates | 3 |
| Curated packs | 4 |
| Draft / held-back resources | 149 (in `factory/batches/claude-recovery-23-36.json`, source in handoff bundle `a551793`) |
| Rejected | 0 (nothing deleted; held-back items can be repaired) |

## Validation evidence

- `npm run lint`: 1,089 recipes OK. `npm test`: 132/132. `npm run check`: 0 errors, 0 warnings; Knowledge Core 1,089 recipes, 1,233 approved resources.
- `tools/batch-qa/a11y-audit.js` on the 280 approved: 0 critical/serious. Same audit on the 809 baseline: 42 with serious findings (pre-existing, not changed in this batch).
- `tools/batch-qa/near-duplicates-and-render.js`: 0 near-duplicates ≥ 0.72; 0 page errors; 0 overflow at 1024 px. Two "empty render" flags are false positives (a 1 px divider and a spinner whose first frame is scale(0)).
- Agent 03 `reduced-motion-audit.cjs`: baseline 202 open; after the batch 313 (280 new components counted) ; after fallbacks 45 (40 JS-motion, 5 stale metadata already reviewed by Agent 03).
- `tools/batch-qa/verify-reduced-motion.js` on the 268 fixed: all pass except 3 intentional 150 ms colour/shadow/filter feedback transitions (neon glow, magnetic button, hover zoom).
- Agent 03 `motion-regression.cjs`: 4/6 pass. `hover-zoom-frame` and `clip-reveal-on-scroll` fail only on `visible: !!document.body.innerText.trim()`; both are image-only components with no text, so they cannot pass that assertion in either motion mode. Proposed assertion correction for Agent 03: treat content as visible when any element has a non-zero box and opacity > 0. Under reduce both images are fully visible (clip-path `none`, no scale), verified in headless Chrome.

## Performance

Recipe files loaded up front: 1,569,255 bytes before, 1,852,224 after (+18 %); gzip 385,900 → 450,764 (+17 %). LCP/INP not measured in this environment. Lazy per-category loading is recommended before the next checkpoint (R-18).

## Remaining

- 40 JS-motion records (scroll reveals first): listed by `qa/agent03/reduced-motion-audit.cjs`.
- 102 held-back components with contrast/label findings: repair and re-run.
- 46 variants: register as variants once the schema supports it (Agent 01).
- Pre-existing 42 baseline components with serious a11y findings.
- Knowledge Core duplicate ids `ai` and `playground` across resource types (Agent 03 finding): not changed here; Agent 01 owns Knowledge ids.
