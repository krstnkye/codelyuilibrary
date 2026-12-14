# Codely remaining defects (Claude 2, 2026-12-14)

This is the honest list of what is not finished on `claude/strict-product-audit`. Nothing here is counted as complete anywhere else.

## Components (2,186 validated, 2,200 built)

| # | Defect | Impact | Owner | Next step |
|---|---|---|---|---|
| 1 | 4 serious accessibility flags remain: Typewriter Headline and Typewriter Heading (text is empty on the first frame, filled by JS; they now carry an `aria-label`), Slide-out Drawer (hidden with `inert`, which the audit does not understand), Milestone Progress Track (label sits next to its marker, not inside it) | Audit-tool limits; real screen-reader output was checked by reading the markup, not with a screen reader | Agent 03 | Teach `core/a11y.js` about `inert` and `aria-label`, or verify with a screen reader |
| 2 | 25 near-duplicate pairs kept as distinct variants after side-by-side review | They count as components; a stricter reviewer may merge some | Founder or Agent 03 | Review `factory/batches/held-back-duplicates-2200.json` notes |
| 3 | Copy and export were not tested per component (only the shared export pipeline and e2e samples) | A single recipe with a broken export would not be caught | Agent 03 | Add an export round-trip gate over all 2,186 |
| 4 | Blend Mode Cursor keeps its requestAnimationFrame loop under reduced motion (the cursor snaps instead of easing) | Low; no motion, only a follow loop | Claude 2 | Switch to a pointermove handler |
| 5 | Print Page Header renders empty on screen | By design (print-only) | none | Keep; label it in the card |
| 6 | 149 recipes held back from the old branch `a551793` (46 "II" variants, 102 a11y fails) | Not counted anywhere | Claude 2 | Repair only if the founder wants more than 2,186 |
| 7 | Originality, licensing and dependency checks are by review only: every recipe is vanilla HTML/CSS/JS with no external dependency, but there is no automated similarity check against outside libraries | Medium for legal confidence | Agent 03 | Add a dependency/URL scan gate |

## Product interface

| # | Defect | Owner | Next step |
|---|---|---|---|
| 8 | ~~Font catalogue~~ Done by Agent 02 on 544b6fa (270 families in Brand Kit and Playground); Claude presets use only catalogue families | Agent 02 | none |
| 9 | App-wide standardisation is partial: Mascot Studio, Explore, Finder and Showcase still use the legacy lab header (Back link, breadcrumb, oversized title) | Claude 2 | Move them to the cx-page header |
| 10 | Mascot state Goodbye is not used in the product. (Correction: Waiting is used, as the default empty-state pose and on Accessibility Check results that need manual review.) | Founder | Decide where Goodbye belongs or retire it |
| 11 | Founder item 6 (Agent 02 scope) | Agent 02 | See CODELY_FOUNDER_FEEDBACK_MATRIX.md |
| 12a | The contrast sweep covered page content in its default state. Open menus, dialogs, drawers, toasts and admin pages were not swept | Agent 03 | Extend tools/batch-qa/ui-contrast-sweep.js to interactive states |
| 12 | Admin console responsive overflow was intermittent in batch 1; not reproduced since the table fix | Agent 03 | Keep in the e2e viewport sweep |

## Needs the founder

| # | Item |
|---|---|
| 13 | Approve or edit the two new founder-story paragraphs and the brand philosophy copy on About |
| 14 | Approve publishing the founder portrait; then add the file and set `FOUNDER_PORTRAIT_PUBLISHED = true` in `platform/studio.js` |

## Delivery

| # | Item |
|---|---|
| 15 | The branch is not on GitHub. It travels as the handoff zip; Codex 2 pushes it |
