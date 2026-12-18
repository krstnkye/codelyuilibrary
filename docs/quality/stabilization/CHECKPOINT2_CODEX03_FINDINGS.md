# Checkpoint 2 — Codex 03 independent findings on `bfb6ede`

Claude 01 (acting lead), 2026-12-17. This checkpoint is separate from the regression checkpoint `ede9221`, which holds the full 2,186 rerun evidence. This one changes 10 components and nothing else. **Automated evidence / candidate — awaiting Codex 03 acceptance.** All 2,186 IDs are preserved (2,186 loaded, 2,186 unique).

## Reconciliation of every finding

| # | Finding (Codex 03) | Registry ID | In the 259 ledger? | Classification | Result |
|---|---|---|---|---|---|
| 1 | User Menu Dropdown, 2px overflow at 320 | `user-menu-dropdown` | No | **New** (engine gap A) | Repaired in checkpoint 2 |
| 2 | Magnetic Buttons, 27px at 320 / 7px at 360 | `magnetic-buttons` | No | **New** (engine gap A) | Repaired in checkpoint 2 |
| 3 | Circular Stat Rings, 9px at 320 | `circular-stat-rings` | No | **New** (engine gap A) | Repaired in checkpoint 2 |
| 4 | Newsletter Signup Strip, 18px at 390 | `newsletter-signup-strip` | Yes (no-h-overflow) | **Duplicate**, already repaired (B-preview, `c13f7b1`) | Not in Codex 03's open list on bfb6ede; 0px at every frame from 266 to 1440 |
| 5 | Center Glow Divider, zero width | `center-glow-divider` | Yes (nonzero-size) | **Duplicate**, already repaired (C-blank, `0e1f100`) | Not in the open list; paints at every frame |
| 6 | Notification Settings, unnamed checkbox | `notification-settings-row` | Yes (accessible-names) | **Duplicate**, already repaired (D-names, `6e47e09`) | **Independently confirmed resolved by Codex 03** |
| 7 | Inline Date Picker, keyboard focus lost on a disabled date | `inline-date-picker` | Yes, but only for contrast (manual review) | **New finding** on a known ID (engine gap C) | Repaired in checkpoint 2; contrast stays manual review |
| 8 | Collapsible Print Preview, closed body omitted in PDF | `collapsible-print-preview` | No | **New** (engine gap D) | Repaired in checkpoint 2, as the owner decided: "Print everything expanded" |
| 9 | 14 invisible in-app previews | — | 10 of them, yes (nonzero-size) | 10 **duplicate**, repaired in C-blank `0e1f100` (Codex 03 confirms 10/14) | 4 left, see rows 9a–9d |
| 9a | Blurred Circle Accents (clipped) | `blurred-circle-accents` | No | **New** (engine gap B) | Repaired in checkpoint 2 |
| 9b | Cinematic Overlay Hero (clipped) | `cinematic-overlay-hero` | No | **New** (engine gap B) | Repaired in checkpoint 2 |
| 9c | Embed Video Frame (clipped) | `embed-video-frame` | No | **New** (engine gap B) | Repaired in checkpoint 2 |
| 9d | Floating Orbs Animation (clipped) | `floating-orbs-animation` | Yes, for controls only (SYS-03) | **New** (engine gap B); controls are **owned by Codex 02** | Preview repaired in checkpoint 2; controls stay open for Codex 02 |
| 10 | Social Share Row, glyph-only button names | `social-share-row` | Yes, for contrast only (repaired `6e47e09`) | **New finding** on a known ID (engine gap E) | Repaired in checkpoint 2 |

Nothing in this list is caused by the shared preview host, `app.js`, `core/customize.js` or the print/export pipeline. Every cause is in the recipe's own HTML/CSS/JS, so no new Codex 02 report is needed. The only Codex 02 item here is `floating-orbs-animation`'s delay/pause controls, already in `CODEX02_MOTION_CONTROLS_REPRO.md`.

## Why the engine passed them (engine gaps — my ownership, Claude 01)

- **A. Frame width.** The engine renders the preview at the full viewport width (320, 360…). In the app, the preview frame is narrower than the window. At a 320px window the gallery card frame is 278px wide and the detail stage about 266–270px. I reproduced Codex 03's numbers at those frame widths: magnetic-buttons 25/23px at 266/270 and 5/3px at 306/310, circular-stat-rings 11/9px, user-menu-dropdown 2px at 266.
- **B. Clipped content.** The `nonzero-size` check adds up visible area over every element. These 4 roots had **0px width** at all six widths (`overflow:hidden`, absolutely positioned children, no intrinsic width), but their children's rectangles were still counted. The children were clipped away, so the preview was blank.
- **C. Keyboard.** The engine has no keyboard-navigation check.
- **D. Print.** The engine has no print-media or PDF check.
- **E. Name quality.** `accessible-names` accepts any non-empty name, so a glyph like "f" or "𝕏" passes.

These are recorded as engine backlog. I did not change the engine in this checkpoint: changing a check would invalidate the full regression evidence (`ede9221`) that this checkpoint is compared against. The new probes are in `tools/quality/probes/`.

## Repairs (recipe source only)

| ID | Change |
|---|---|
| `magnetic-buttons` | Row wraps and centres (`flex-wrap:wrap;justify-content:center`); padding `clamp(12px,6vw,40px)` instead of a fixed 40px |
| `circular-stat-rings` | Row wraps and centres; the rings keep their 130px size |
| `user-menu-dropdown` | Menu `min-width:min(190px, calc(50vw + 50% - 24px))`: 190px wherever it fits (unchanged on desktop), and never wider than the space beside a centred trigger |
| `inline-date-picker` | Past dates use `aria-disabled="true"` instead of `disabled`, so they stay focusable (APG date-grid pattern); clicking or pressing Enter on them does nothing; the same muted style |
| `collapsible-print-preview` | `beforeprint` opens every closed section and `afterprint` restores each one's previous state. The PDF always has the full content and the screen state does not change (owner decision) |
| `blurred-circle-accents`, `cinematic-overlay-hero`, `embed-video-frame`, `floating-orbs-animation` | Root gets `width:100%;box-sizing:border-box` (its own `max-width` still caps it): the same approach as the C-blank repairs |
| `social-share-row` | `aria-label`: "Share on Facebook", "Share on X", "Share on LinkedIn", "Copy link" |

No `overflow:hidden` was added, no control was removed or disabled, no threshold or test was changed, and no name or ID was changed.

## Before and after evidence (`checkpoint2/before`, `checkpoint2/after`)

**In-app frames** (`tools/quality/probes/inapp-frames.js`): horizontal overflow in px inside the real gallery card frame at app widths 320/360/390/1440 (278/318/348/302px wide) and at detail-stage widths 266/270/306/310/336/340.

| ID | Before | After |
|---|---|---|
| `magnetic-buttons` | 19, 0, 0, 7 · 25, 23, 5, 3, 0, 0 | all 0 |
| `circular-stat-rings` | 5, 0, 0, 0 · 11, 9, 0, 0, 0, 0 | all 0 |
| `user-menu-dropdown` | 0, 0, 0, 0 · 2, 0, 0, 0, 0, 0 | all 0 |
| the other 7 | all 0 | all 0 |

**Clipped previews**: root width in the engine's six widths (320/360/390/768/1024/1440).

| ID | Before | After |
|---|---|---|
| `blurred-circle-accents` | 0 at all six | 272 / 312 / 342 / 500 / 500 / 500 |
| `cinematic-overlay-hero` | 0 at all six | 272 / 312 / 342 / 600 / 600 / 600 |
| `embed-video-frame` | 0 at all six | 272 / 312 / 342 / 480 / 480 / 480 |
| `floating-orbs-animation` | 0 at all six | 272 / 312 / 342 / 500 / 500 / 500 |

**Keyboard** (`tools/quality/probes/datepicker-keyboard.js`, "today" fixed at 2026-12-17; ArrowLeft ×2, ArrowUp ×2, ArrowRight from today):
- before: focus is lost to `BODY` on the first key
- after: focus stays in the grid on every step (Dec 16, 15, 8, 1, 2 — all past); Enter on a past date selects nothing.

**Print** (`tools/quality/probes/print-check.js`, real `page.pdf()` of the closed section):

| | Before | After |
|---|---|---|
| beforeprint fired during PDF | yes | yes |
| Section open while printing | no | **yes** |
| PDF size | 858 bytes (empty page) | 22,175 bytes (content) |
| On-screen state after printing | closed | closed (unchanged) |

The PDFs are in `checkpoint2/before|after/collapsible-print-preview.pdf`.

**Export regression**: standalone export at 390 and 1440 has 0px overflow for all 10 IDs, before and after.

**Engine (six widths + export 390/1440, all 13 checks)**: the same 10 IDs run at `ede9221` (before, clean temp worktree) and at the checkpoint (after): 8 pass and 2 fail both times, `compare.js` 0 regressions, contract v1 0/0 both times. The engine cannot see these defects (gaps A–E), which is why the probes above are the evidence. The 2 engine failures are unchanged and not part of this checkpoint: `inline-date-picker` contrast (manual review: past dates are inactive) and `floating-orbs-animation` controls (SYS-03, Codex 02).

## Library-wide follow-up (not in this checkpoint)

A read-only scan of all 2,186 previews in the real gallery-card frame found **77** IDs with horizontal overflow in the 278px card at a 320px app width, and 16 that paint nothing inside the 190px-tall card. See `checkpoint2/INAPP_CARD_SCAN_BACKLOG.md`. I propose these as the next responsive workstream, after the engine learns the in-app frame widths (gap A); some need a product decision first.

## Collapsible Print Preview — owner's acceptance criteria (approved 2026-12-18)

The owner approved "print everything expanded" and set six criteria. I checked the existing repair (`b445376`) against all six with `tools/quality/probes/print-acceptance.js` and needed no further code change. The probe builds the component through the real app pipeline and tests it in four places:
- **preview**: the in-app sandbox document
- **export**: the standalone HTML export opened from disk
- **zip**: the `html/` folder of the real ZIP download
- **stress**: the export with 4 sections (2 open, 2 closed) of 40 numbered paragraphs each, to force several pages

Each place gets a real `page.pdf()` (A4), the PDF text is read with `pdftotext`, and every paragraph marker is counted.

| # | Criterion | How it is measured | Before (`ede9221`) | After (`b445376`) |
|---|---|---|---|---|
| 1 | All sections print fully expanded | every section's text is in the PDF; every body has height in print media | **Fail**: the closed section's text is absent; stress: 80 of 160 paragraphs missing (both closed sections) | **Pass** in all 4 places (160/160 in stress) |
| 2 | On-screen collapsed/expanded state unchanged | `<details open>` per section before printing, after `page.pdf()`, and after beforeprint/print/afterprint | Pass (nothing ever opened) | **Pass**: `[closed, open, closed, open]` before and after |
| 3 | Not clipped, duplicated or missing | each marker exactly once; no body taller than its box (`overflow:hidden` section) in print | **Fail** (missing) | **Pass**: 0 missing, 0 duplicated, 0 clipped |
| 4 | Multi-page pagination correct | page count, no blank page, paragraph order kept across pages | **Fail**: single-section PDFs are an empty page; stress loses order | **Pass**: stress prints on 5 pages, sections start on pages 1/2/3/4, every paragraph in order, no blank page |
| 5 | Keyboard and accessibility work | Tab focuses the summary; Enter and Space toggle; accessibility tree role `DisclosureTriangle` with `expanded` matching the state, checked before and after printing | Pass | **Pass** in all 4 places |
| 6 | Standalone exports keep the same print behaviour | criteria 1–5 on the HTML export and the ZIP's `html/` folder | **Fail** (same defect) | **Pass**: export and ZIP behave the same as the preview |

Evidence is in `checkpoint2/print-acceptance/before|after/`: the PDFs per place, the `pdftotext` output and `print-acceptance.json`.

Design note for the owner and Codex 03 (not changed): the recipe's original print CSS hides the `<summary>` toggle label in print (`@media print{.cl-pprev summary{display:none}}`). The PDF therefore has the section **bodies** but not the toggle labels. That is the original design, and I left it alone. If you want section titles to print as headings, it is a one-line change in the recipe — say the word.

### Section titles print as headings (owner decision, 2026-12-18)

The owner chose "Print titles as headings". This is a print-only change in the recipe's `@media print`. The `<summary>` was `display:none` in print. It now prints as a plain heading above its contents: block, dark ink on the page, 16px, no background, `break-after:avoid`. There's no toggle marker in print either (`list-style:none` and `::marker` hidden, as on screen). The on-screen look is unchanged.

Re-run of the six criteria (`after-titles/`): **all pass in preview, HTML export, ZIP and the 5-page stress PDF.** The probe now also requires each title to be printed exactly once, before its body and on the same page as the first line of its body (preview/export/ZIP: "Print preview section" ×1; stress: Section 1–4 ×1 each, on pages 1/2/3/4, in order).

Orphan sweep (`tools/quality/probes/print-orphan-sweep.js`): section 2's title was moved down the page in 20px steps (0–1100px) and in 2px steps across the page boundary (940–1010px), 92 positions in all. It printed on the same page as its body every time, including where it crosses from page 1 to page 2. Control without `break-after:avoid`: also 0 orphans. Chromium already keeps this title with its body, so the rule is a safeguard for other print engines, and this sweep cannot prove its effect in Chrome.

Regression for this change: the engine at six widths (0px overflow) and in the standalone export at 390/1440 (0px) passes; contract v1 0/0; `compare.js` 0 regressions. `npm run check`, `npm run lint`, `npm run e2e:repairs` and knowledge sync pass. `npm test` is 239/241 under load, and the 2 timing tests pass 2/2 when run alone (pre-existing).
