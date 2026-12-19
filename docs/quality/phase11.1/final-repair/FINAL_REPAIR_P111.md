# Phase 11.1 final responsive repair (Claude 01)

Branch `claude/phase11.1-gallery-engine`, starting from 98961e8 (`phase11.1-checkpoint-1`).
Tag **`phase11.1-final-repair`**. AWAITING INDEPENDENT ACCEPTANCE (Codex 03). Not merged, not deployed.

## Commits (on top of 98961e8)

| SHA | What |
|---|---|
| ca57e5c | cherry-pick of df4bf6e: print-acceptance probe and checkpoint 2 print evidence |
| aadcac1 | cherry-pick of 5e8cdb2: keep evidence PDFs/PNGs binary |
| feb4e50 | cherry-pick of 04619cf: **collapsible-print-preview prints section titles** (the accepted fix from checkpoint 529eb9c). Only conflict: the generated knowledge index, regenerated with `node tools/knowledge-sync.js` |
| 39b2a9b | **repair**: 6 Codex 03 gallery IDs, 2 same-class IDs, user-menu-dropdown transient |
| (docs commit, tagged) | this folder, ledger, handoff |

Files changed by the repair: `recipes-7/11/12/14/19/41/52.js`, `tools/quality/phase11.1/narrow-tier-fixes.json`, regenerated `data/knowledge-*.json`, new read-only probes `tools/quality/probes/frame-sweep.js` and `resize-timing.js`. `core/` untouched (`core/customize.js` and `core/sandbox.js` included).

## 1. Six gallery overflow failures

**Reproduced** at 98961e8 with Codex 03's conditions: real gallery card iframe measured in the live app at a 320px app width (278×189), `CX.API.buildPreview` document, horizontal `scrollWidth − clientWidth`. Result: 7, 10, 4, 9, 14, 2px, the same six IDs.

**Root cause.** All six have a min-content width between the 230px content box of the card (278 minus the sandbox's 24px body padding) and 278px. The checkpoint 1 ledger filed them as needing the shared sandbox patch SYS-P111. Measuring more surfaces showed that was not enough: in the 270px detail frame they overflow by 8–22px, and in the enlarged preview at a 320px app (a 228px frame) by 31–64px, where no padding change would help. So they are component defects, and they are fixed in the component.

**Repair.** One `@media (max-width:319px)` block per recipe, kept in `narrow-tier-fixes.json` and applied by `apply-narrow-tier.js` (idempotent, `--check` passes 73/73). Layout at 320px and wider is unchanged. No `overflow:hidden`, nothing hidden or clipped.

| ID | Narrow-tier change |
|---|---|
| leaderboard-table | cell padding 14→6px, header 10.5px with less letter spacing, caption 16px |
| threaded-comment-section | avatar gap 8px, action row wraps, reply indent 8px, comment input `min-width:0` |
| agenda-list-view | card padding 10px, date column 40px, date 22px, event rows wrap |
| rich-profile-hover-card | card is centred on the paragraph instead of the link, `width:min(250px,100%)`, `box-sizing:border-box` (the export has no global border-box; without it the export overflowed by 3–8px). Replaces checkpoint 1's tier for this ID |
| certificate-of-completion | paddings 12/16/16px, label spacing 2px, name 1.75rem, signature lines 64px |
| underline-tab-nav | tab padding 6px, 0.8rem, tabs wrap below about 220px |

**Before → after (px of horizontal overflow; evidence in `evidence/`)**

| Component | Gallery card 278 | Detail 270 | Enlarged preview 228 (app 320) | Export 278 / 270 / 228 | Frame sweep 200–1440 after |
|---|---|---|---|---|---|
| leaderboard-table | 7 → 0 | 15 → 0 | 57 → 0 | 0 / 0 / 41 → 0 / 0 / 0 | worst 0 |
| threaded-comment-section | 10 → 0 | 18 → 0 | 60 → 0 | 0 / 2 / 44 → 0 / 0 / 0 | worst 0 |
| agenda-list-view | 4 → 0 | 12 → 0 | 54 → 0 | 0 / 0 / 38 → 0 / 0 / 0 | worst 0 |
| rich-profile-hover-card | 9 → 0 | 13 → 0 | 0 → 0 | 10 / 14 / 35 → 0 / 0 / 0 | worst 0 |
| certificate-of-completion | 14 → 0 | 22 → 0 | 0 → 0 | 0 / 0 / 31 → 0 / 0 / 0 | worst 0 |
| underline-tab-nav | 2 → 0 | 8 → 0 | 49 → 0 | 0 / 0 / 33 → 0 / 0 / 0 | worst 0 |

The enlarged-preview column uses `expanded-preview.js`, which counts only visible elements past the frame edge (the hover card is hidden until hover). The sweep covers frames 200, 214, 228, 230, 250, 268, 270, 278, 300, 319, 320, 360, 390, 480, 768, 1024 and 1440px.

**Two more IDs of the same class.** social-post-card (7px) and emoji-feedback-form (13px) were the other two SYS-P111 IDs in the ledger. Codex 03 did not list them, but they failed the same probe, so they were repaired the same way (7 → 0 and 13 → 0, 0 across the sweep, export and enlarged preview). Revert their two entries in `narrow-tier-fixes.json` if they should wait.

Screenshots of the 278 card after repair: `evidence/shots/`.

## 2. User Menu Dropdown: classification with evidence

**Classification: a legitimate transient rendering defect in the component.** It is not a preview-resize synchronisation issue and not only a measurement-timing artefact.

Evidence:
1. **Reproduced in the app** (`resize-timing.js`, menu open in the enlarged preview, window resized 1280 → 390 → 320). At 98961e8: **11px** 3ms after the resize to 320, 0px from 59ms on. Codex 03 reported 9–11px. After the repair: 0px at every sample (3–1215ms). `evidence/user-menu-resize-inapp-*.json`.
2. **Reproduced outside the app shell** (`evidence/user-menu-resize-isolated.js`, a plain page with the playground document, one-step viewport change, no app code involved). 375 → 228: 21, 18, 3, 0px at 0, 36, 68, 116ms. The computed `min-width` is an interpolation mid-way, for example `calc(0.59 * min(190px, 50% + 163.5px) + 0.41 * min(190px, 50% + 90px))` at 68ms. The menu is really painted past the frame edge during that time.
3. **Cause.** The menu rule is `.cl-umenu ul{… min-width:min(190px,calc(50vw + 50% - 24px)); … transition:.2s}`. A bare `transition:.2s` animates `all` properties, including `min-width`, which depends on `vw`. When the frame narrows, the target `min-width` drops at once, but the used value animates for 200ms. Frames where `min-width` stays at 190px (about 270px and wider) never showed it, which is why the earlier 270px and 320px checks could not reproduce it.
4. **Why not the other two.** The preview iframe uses `width:100%` in Fit mode and has no debounce on its own width. Inside the iframe, layout is synchronous: with the transition limited (variant run in the same script), overflow is 0 at every sample for the same resize. A measurement read at any moment returns what is painted, and what is painted overflows. So the timing only decides whether you catch it.

**Repair.** `transition:opacity .2s,transform .2s,visibility .2s` (the open/close animation is unchanged). Settled layout is unchanged at every width (geometry compare: 0 changes at 320px and wider).

## 3. Print-title preservation

98961e8 branched from ba0fc13 and never contained checkpoint 2's print work. `git merge-base --is-ancestor 529eb9c 98961e8` is false. The fix itself is 04619cf (`recipes-38.js` print rule: the summary prints as a heading with `break-after:avoid`). 529eb9c only adds it to the checkpoint 2 manifest. The chain df4bf6e → 5e8cdb2 → 04619cf was cherry-picked with `-x`, so authorship and origin stay visible. The only conflict was the generated knowledge index, which was regenerated. `recipes-38.js` now matches 04619cf byte for byte for this recipe. No other Phase 11.1 file touches `collapsible-print-preview`, so there is nothing for Codex 01 to reconcile. The note to Codex 01 is in `INTEGRATION_P111_FINAL.md`.

Re-run on this branch: `print-acceptance.js` all 6 criteria pass in preview, export, ZIP and the 5-page stress PDF. `print-orphan-sweep.js`: 56 positions, 0 orphaned (`evidence/print-*.json`).

## 4. Regression

| Check | Result |
|---|---|
| `node tests/e2e.js` | **172 PASS, 0 FAIL** |
| `npm test` | 241/242. The one failure is the known timing test "registry: 2,000-record…" (B6); run alone it passes |
| `npm run lint` | OK |
| `npm run check` (includes knowledge check) | OK |
| `npm run e2e:quality` | all self-tests passed |
| `npm run e2e:repairs` | all repair regression checks passed |
| Gallery card, all 81 ledger IDs | 98961e8: 8 overflow. Now: **0**. No ID worse in card or 320 frame (`evidence/gallery-card-81-*.json`) |
| Four-context compare (10 IDs × 228/268/270/278/320/390/768/1440) | schema changed 0, geometry changed at ≥320px 0, new overflow at ≥320px none. Export carries the tier for all 8 repaired IDs (`evidence/contexts-*.json`) |
| Enlarged preview, app 320 and 390, default and Mobile preset | 0px for all 7 IDs, menu open for user-menu-dropdown |
| Component IDs / categories | 2,186 / 57, identical sets to 98961e8 |
