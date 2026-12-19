# Manual review: 12 cases, reproducible test instructions (Phase 11.1, Workstream C)

Prepared by Claude 01 for independent acceptance by Codex 03 and the founder. These 12 IDs are **not repaired**: each one needs a person to decide whether the measured behaviour is acceptable. The automated engine still reports them as failing on purpose, so nothing is suppressed. Phase 11.1 made no change to any of these 12 components.

## Setup (all cases)

1. Check out `claude/phase11.1-gallery-engine` (tip given in `CODEX03_ACCEPTANCE_HANDOFF_P111.md`) and run `npm start`. The app serves http://localhost:8080 (port 8080 only; stop whatever else holds it).
2. Sign in with any local test account.
3. Browser: current Chrome. DevTools device toolbar for widths. For reduced motion: DevTools > More tools > **Rendering** > *Emulate CSS media feature prefers-reduced-motion* = `reduce`. For print: Ctrl+P (print preview) or Rendering > *Emulate CSS media type* = `print`.
4. Route for every case: `http://localhost:8080/#component/<id>`. Unless stated, test the detail preview at **1024px** (where the engine measures contrast) and **390px**.
5. Contrast: use DevTools > Elements > the text node > Styles colour swatch (contrast ratio shown), or any WCAG contrast checker on the two colours named below.
6. Engine cross-check (automated only, not acceptance): `node tools/quality/engine.js --ids <id> --workers 1 --out work/quality/manual-<id>` (use a fresh `--out` folder: an existing one is resumed).

Record a verdict per case: **Accept as designed** (exemption applies), **Defect** (needs a repair), or **Needs product decision**. Evidence: one screenshot per step marked (S).

---

## A. Contrast: disabled controls (WCAG 1.4.3 exempts inactive UI components): 4 cases

### MR-01 `appointment-time-slot-picker`
- Viewport: 1024 × 900, then 390 × 740.
- Steps: open the route. Identify the slots the engine flags (`9:30`, `14:00`, ratio 1.89:1). (S) Inspect each: confirm it is a `<button disabled>` (or `aria-disabled="true"`) and that the booked state is also conveyed by something other than colour (strike-through, "Booked" label or icon). Tab through the slots: the flagged slots must not receive focus or be selectable; click them: nothing is selected.
- Expected: the low-contrast slots are disabled, unreachable and unselectable; every enabled slot is at least 4.5:1.
- Pass: all four conditions hold → **Accept as designed**. Fail: any flagged slot is focusable/selectable, or enabled slots are under 4.5:1 → **Defect**.

### MR-02 `date-range-picker`
- Viewport: 1024, then 390.
- Steps: open the route. The engine flags day buttons `10`–`14` at 1.89:1. (S) Inspect: they must be disabled days (outside the allowed range). Keyboard: arrow keys move focus over enabled days only (or announce disabled). Pick a start and end date among enabled days.
- Expected / Pass / Fail: as MR-01. Also fail if the disabled state is not exposed to assistive technology (`disabled` or `aria-disabled`).

### MR-03 `inline-date-picker`
- Note: keyboard behaviour was repaired and accepted in checkpoint 2; this case is **contrast only**. Do not re-test the keyboard here.
- Steps and criteria: as MR-02 (flagged days `10`–`14`, 1.89:1).

### MR-04 `size-and-colour-picker`
- Viewport: 1024, then 390.
- Steps: open the route. The engine flags `XS` at 2.4:1. (S) Confirm XS is out of stock: disabled control, struck through, and a text alternative (for example "XS, out of stock") reachable by a screen reader. Try to select XS by mouse and keyboard.
- Pass: XS cannot be selected and its state is conveyed by more than colour → **Accept as designed**. Fail otherwise → **Defect**.

## B. Contrast: logotype placeholders (WCAG 1.4.3 logotype exception): 2 cases

### MR-05 `logo-marquee`
- Viewport: 1024, then 390. Also run with reduced motion on (the marquee should stop or slow).
- Steps: open the route. Flagged items: `React`, `Vue`, `Svelte`, `Angular` … at 2.63:1. (S) Decide whether these read as **brand logotypes** (decorative placeholders a user replaces with real logos) or as **content text** a visitor must read.
- Decision needed: if logotypes → **Accept as designed** (recommend `aria-hidden` on duplicates and a visible or SR-only list label). If they are content → **Defect** (raise to 4.5:1, or 3:1 if at least 24px / 18.66px bold).

### MR-06 `logo-strip-with-caption`
- Steps: as MR-05. Flagged: `NORTHWIND`, `Acme Co`, `◆ Lumen`, `orbit/labs`, `Pinecone` (22px / 800 weight, 2.47:1). Note that 22px bold counts as large text, so the non-logo threshold would be **3:1**, not 4.5:1.
- Decision needed: as MR-05. The caption text itself must be at least 4.5:1 in either case.

## C. Contrast: decorative watermark numeral: 1 case

### MR-07 `numbered-step-card`
- Viewport: 1024, then 390.
- Steps: open the route. The engine flags the ghost numeral `01` (70px, 1.35:1). (S) Check whether the step number is also given as visible text elsewhere in the card (a step label) and whether the large numeral is `aria-hidden`.
- Pass (**Accept as designed**): the numeral is decorative (`aria-hidden="true"`) and the step number is available as readable text. Otherwise **Needs product decision**: make it decorative, or raise it to 3:1 (large text), for example alpha .4.

## D. Reduced motion: deliberate alternatives (WCAG 2.3.3, 2.2.2): 4 cases

For each: open the route at 390 × 740 with reduced motion **off**, (S) note the animation. Turn reduced motion **on** and reload the preview (Reload preview button). (S) Observe for 10 seconds.

### MR-08 `dna-helix-loader`
- Current reduced-motion behaviour: slowed to 6s but still translates 50px.
- Pass: under reduce, no element moves more than a few pixels and nothing loops faster than once per 5s → **Accept**. Fail: visible travel or rotation remains → **Defect**. Recommendation on record: opacity-only fallback.

### MR-09 `infinite-scroll-loader`
- Current: status spinner slowed to 2s under reduce.
- Decision: is the spinner **essential** (the only loading signal)? If yes, a slowed spinner plus a text status ("Loading…") is acceptable → **Accept**. If a text status is missing → **Defect**.

### MR-10 `orbit-dots-loader`
- Current: spin replaced by an opacity fade under reduce.
- Pass: under reduce there is no rotation or translation, only a fade → **Accept as designed**.

### MR-11 `square-grid-pulse-loader`
- Current: pulse slowed to 4s under reduce.
- Pass: under reduce the pulse is a scale or opacity change of at most 1.1× with no travel → **Accept**. If the squares still move position or flash more than 3 times per second → **Defect**.

## E. Print-only component: 1 case

### MR-12 `print-page-header`
- By design it is `display:none` on screen and shown by `@media print`, so the engine's on-screen size check cannot see it.
- Steps: open the route at 1024. (S) The screen preview is empty or shows only the explanatory frame: expected. Click **Download ZIP**, open `index.html` from the ZIP in Chrome, press Ctrl+P. (S) Print preview, first page.
- Expected: the header (logo or title, document title, date or page info) is shown at the top of the printed page, legible in black on white, not clipped at A4 or Letter, and does not overlap body content.
- Pass: all hold in print preview from both the in-app preview (Ctrl+P in a standalone tab) and the exported ZIP → **Accept**. Fail: missing, clipped or overlapping in print → **Defect**.
- Automated companion (not acceptance): `node tools/quality/probes/print-check.js` (Phase 11 print probe, unchanged in 11.1).

---

## Summary table

| # | ID | Check | Width(s) | Question for the reviewer |
|---|---|---|---|---|
| MR-01 | appointment-time-slot-picker | contrast | 1024, 390 | flagged slots disabled and unreachable? |
| MR-02 | date-range-picker | contrast | 1024, 390 | flagged days disabled and exposed as disabled? |
| MR-03 | inline-date-picker | contrast | 1024, 390 | as MR-02 (keyboard already accepted) |
| MR-04 | size-and-colour-picker | contrast | 1024, 390 | XS out of stock, unselectable, not colour-only? |
| MR-05 | logo-marquee | contrast | 1024, 390 | logotypes or content? |
| MR-06 | logo-strip-with-caption | contrast | 1024, 390 | logotypes or content (3:1 large text)? |
| MR-07 | numbered-step-card | contrast | 1024, 390 | watermark decorative and number available as text? |
| MR-08 | dna-helix-loader | reduced-motion | 390 | travel remaining under reduce? |
| MR-09 | infinite-scroll-loader | reduced-motion | 390 | essential spinner with text status? |
| MR-10 | orbit-dots-loader | reduced-motion | 390 | fade only under reduce? |
| MR-11 | square-grid-pulse-loader | reduced-motion | 390 | pulse without travel or flashing? |
| MR-12 | print-page-header | print | 1024 + print | header correct in print preview? |
