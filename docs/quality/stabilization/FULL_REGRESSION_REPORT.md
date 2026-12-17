# Full automated regression — all 2,186 components

Claude 01 (acting lead), 2026-12-17. Branch `claude/phase11-stabilization`. **Automated evidence only — not independent acceptance.**

Run: `tools/quality/engine.js`, 4 workers, the same 5 stages as the original coverage run, all 13 checks, six widths (320/360/390/768/1024/1440) and standalone export at 390/1440. Stages 1–3 ran at `3713df5` and stages 4–5 at `bfb6ede` (the PC went offline during stage 4; the engine refuses results from a different revision, so stage 4 was rerun completely). Between those revisions only docs and `dual-panel-hero` (index 1914, stage 5) changed: every stage 1–3 record's component fingerprint is identical to the tip's (1,040/1,040 checked).
Baseline: `../codely-phase11/work/quality/coverage` (revisions 6ca4104/ea94d1a, 1,927 pass / 259 fail).

## Per stage

| Stage | Components | Before pass | Before fail | After pass | After fail | Regressions (checks) | Fixed (checks, compare.js) | Contract v1 |
|---|---|---|---|---|---|---|---|---|
| s1-0000-0250 | 250 | 219 | 31 | 245 | 5 | 0 | 27 | 0/0 |
| s2-0250-0500 | 250 | 221 | 29 | 244 | 6 | 0 | 23 | 0/0 |
| s3-0500-1000 | 500 | 457 | 43 | 492 | 8 | 0 | 36 | 0/0 |
| s4-1000-1500 | 500 | 444 | 56 | 480 | 20 | 0 | 36 | 0/0 |
| s5-1500-2186 | 686 | 586 | 100 | 622 | 64 | 0 | 42 | 0/0 |
| **Total** | **2186** | **1927** | **259** | **2083** | **103** | **0** | **156** | 0/0 |

Components loaded: 2186 (missing vs before: 0, extra: 0). Regressions (pass → fail): **0**.

## Per check (components failing)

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

## Still failing after (103) — by class

| Class | Count | Owner | IDs |
|---|---|---|---|
| shared-subsystem SYS-03 (motion controls) | 78 | Codex 02 (core/customize.js) | `animated-border-glow-card`, `animated-border-pulse`, `animated-counter-display`, `animated-counter-number`, `animated-dots-background`, `animated-pulse-dot-badge`, `animated-submit-button`, `async-submit-button`, `aurora-borealis-background`, `aurora-gradient-bands`, `bottom-loader-scroll`, `bouncing-dot-spinner` … (full list in DEFECT_LEDGER.csv) |
| component-defect + SYS-03 controls open | 6 | Claude 01 candidate; Codex 03 acceptance | `animated-gradient-line`, `content-skeleton-loader`, `progress-bar-indeterminate`, `progress-bar-loader`, `skeleton-text-block`, `skeleton-text-lines` |
| manual-review | 12 | Codex 03 / founder decision | `appointment-time-slot-picker`, `date-range-picker`, `dna-helix-loader`, `infinite-scroll-loader`, `inline-date-picker`, `logo-marquee`, `logo-strip-with-caption`, `numbered-step-card`, `orbit-dots-loader`, `print-page-header`, `size-and-colour-picker`, `square-grid-pulse-loader` |
| engine-or-app-defect (rid() leading dash) | 3 | Codex 02 (app.js rid()) | `as-featured-in-strip`, `or-text-divider`, `sound-on-vsl-banner` |
| harness-defect | 4 | Claude 01 (quality engine) | `file-type-icon-set`, `gradient-pill-button-group`, `milestone-progress-track`, `pill-segmented-tabs` |

Per-stage evidence: `regression/summary-*.md` (engine summaries), `regression/compare-*.md` (`tools/quality/compare.js` old → new). Raw run data: `work/quality/stab/full/` (not committed; size).
