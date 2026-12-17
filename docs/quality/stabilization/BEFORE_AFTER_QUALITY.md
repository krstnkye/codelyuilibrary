# Before and after — Phase 11 stabilization

Claude 01 (acting lead), 2026-12-17. Branch `claude/phase11-stabilization`. **Automated evidence only — not independent acceptance.**

| | Before (coverage run) | After (`bfb6ede`) |
|---|---|---|
| Components | 2186 | 2186 |
| Pass (all checks) | 1927 | 2083 |
| Fail (≥1 check) | 259 | 103 |
| Pass rate | 88.2% | 95.3% |
| Regressions | — | 0 |

## What moved

| Workstream | Repaired IDs now passing |
|---|---|
| B-export+D-contrast | 1 |
| B-export | 17 |
| B-preview+D-names | 1 |
| B-preview | 75 |
| C-blank | 10 |
| D-contrast | 34 |
| D-motion | 2 |
| D-names | 10 |
| harness-css-valid | 3 |
| prior | 3 |

(`prior` = the 3 c073d3f candidate repairs that the coverage run did not include; `harness-css-valid` = 3 false positives removed by the engine fix 714880a, with no component change.)

## Per check

| Check | Failing before | Failing after |
|---|---|---|
| `accessible-names` | 14 | 3 |
| `clipboard` | 3 | 3 |
| `contrast` | 49 | 14 |
| `controls` | 87 | 87 |
| `css-valid` | 6 | 3 |
| `id-unique` | 3 | 3 |
| `js-runtime` | 3 | 3 |
| `no-h-overflow` | 99 | 3 |
| `nonzero-size` | 21 | 4 |
| `preview-render` | 3 | 3 |
| `reduced-motion` | 9 | 7 |
| `standalone-export` | 4 | 4 |
| `zip-parity` | 3 | 3 |

## What did not move, and why

- **controls (87)**: SYS-03, `core/customize.js` (Codex 02). I did not touch it — see `CODEX02_MOTION_CONTROLS_REPRO.md`.
- **rid() (3 IDs, 13 checks each)**: `app.js rid()` (Codex 02).
- **manual review (12)** and **harness false positives (4, contrast probe)**: need a person or an engine change — see `DEFECT_LEDGER.md`.

Detail per ID: `DEFECT_LEDGER.md` / `.csv`. Per stage: `FULL_REGRESSION_REPORT.md`.
