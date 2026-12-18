# Phase 11.1 regression and export evidence

## Test suites (ba0fc13 before → branch after, same machine)
| Suite | Before (ba0fc13) | After (08540c8 + docs) |
|---|---|---|
| `npm test` | 239/241 pass | 240/242 pass (+1 new contrast test, passes) |
| failing in both | performance: knowledge builds…, registry: 2,000-record… (timing under load while the full harness ran) | same 2, same cause |
| `npm run lint` | OK | OK (515 files, 2186 recipes) |
| `npm run check` | OK | OK (after regenerating the knowledge index, commit c6fe528) |
| `npm run e2e` | 172 PASS, 0 FAIL | 172 PASS, 0 FAIL |
| `npm run e2e:quality` | all self-tests passed | all self-tests passed (keyboard and print probes unchanged) |

## Four-context probe, 77 IDs × widths 268/278/320/390/768/1440 (`tools/quality/probes/contexts.js`)
Compared ba0fc13 with the branch (`compare-contexts.js` → `evidence/ctx-compare.json`):
- Customization schema changed: **0 of 77**.
- New overflow at 320px or wider, in any context (gallery, playground, customised, export): **none**.
- Gallery card fixed: 63. Still overflowing: 8 (shared-container IDs that need SYS-P111).
- Standalone exports containing the narrow tier: **66 of 66** repaired IDs.
- Geometry changes at 320px or wider: only hover-card-preview (6, its intended 479px tier), animated-counter-number (5) and flip-style-digits (12, a live clock). Noise control: two runs of ba0fc13 compared to each other show the same differences for those two animated IDs (`evidence/ctx-noise.json`). animated-counter-number has no repair.

## Gallery-card probe, 77 IDs (`tools/quality/probes/gallery-card.js`, card 278×189 at app width 320)
- ba0fc13: 73 of 77 overflow. Branch: 8 of 77 (all shared-container). With SYS-P111 applied temporarily: 0 of the 10 shared-container IDs.

## Full coverage harness (2,186 IDs, `tools/quality/engine.js`)
Runs on ba0fc13 and on 08540c8 were still running when this checkpoint was tagged. Their comparison is delivered separately (`HARNESS_COMPARE.md`) and does not change the tagged code.
