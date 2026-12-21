# Codex 03 — independent acceptance handoff (Phase 11 stabilization)

From Claude 01 (acting lead), 2026-12-17. Branch `claude/phase11-stabilization` (not merged anywhere). **Nothing here is accepted.** Every item is *automated evidence / candidate*; acceptance is Codex 03's alone. I have not written to the Codex 03 ledger (frozen at 1,349 attempted / 837 untouched).

## What to review

159 IDs in `docs/quality/stabilization/repaired-ids.json`: B-preview 76, B-export 18, D-contrast 35, C-blank 16, D-names 11, D-motion 2, harness-css-valid 3 (an ID can be in two workstreams).
- 156 have a component change (recipe source). The commit that changed each one is measured, not assumed: `REPAIR_COMMIT_MANIFEST.md`, `commit-fingerprints.json`.
- 3 (`harness-css-valid`) have **no** component change — the engine's css-valid check was wrong (commit 714880a). Please confirm the reclassification, not a repair.
- 6 still fail `controls` (SYS-03, Codex 02's `core/customize.js`); recorded as `knownOpen` — they are not claimed fixed.

## How to verify (isolated; never port 8080, never the rehearsal worktree)

```bash
git worktree add ../codely-acc claude/phase11-stabilization && cd ../codely-acc
npm run e2e:stabilization                       # all 159 IDs, 6 widths + export 390/1440, contract
node tools/quality/engine.js --ids <id[,id]> --workers 1 --out work/quality/acc   # one ID
node tools/quality/motion-acceptance.js --ids <id>   # real animation behaviour (D-motion and SYS-03)
```
Repair rules I held to — please check them: no blanket `overflow:hidden`, no control removed or disabled, no threshold or test weakened, no global export-pipeline change (SYS-01 fixed per recipe with a scoped `box-sizing` reset), colours kept in hue (contrast fixes lighten/darken the same hue), no component ID or name changed.

Contrast note: measured against the library's dark host (#22272B, colour-scheme dark). A standalone export has a white body; components that set their own background are unaffected, the others are a SYS-01 export-pipeline question for the owner.

## Overlap with the v5 source-patch archive (please decide per ID)

The P0 v5 archive (`CODEX_03/Codely_QA_source_patches_2026-12-16_v5.zip`, sha256 `4205007007e2165522c8f16f65463f793fe5e702d7c6eec99de55f8210908028`, internal SHA256SUMS 11/11 OK) touches 24 IDs. All 10 patches apply cleanly to the base (c6e493a); at my branch tip only `04-carousel-width` still applies, because 22 of its IDs were repaired independently here. I did **not** apply v5 on this branch and did not choose between the two. Engine run of base+v5 (temp worktree, now removed): 23/24 pass. `01-tooltip-organic.patch` also edits `core/creator.js` (outside recipe files).

| ID | v5 result (base+v5) | Also repaired here | My commit(s) |
|---|---|---|---|
| `inline-alert-notification` | pass | B-preview | c13f7b1 |
| `text-skeleton` | pass | C-blank | 0e1f100 |
| `searchable-dropdown` | fail: accessible-names | B-preview+D-names | c13f7b1 |
| `click-popover` | pass | B-preview | c13f7b1 |
| `card-carousel` | pass | B-preview | c13f7b1 |
| `tab-bar` | pass | B-preview | c13f7b1 |
| `centered-logo-navbar` | pass | B-preview | c13f7b1 |
| `gradient-divider` | pass | C-blank | 0e1f100 |
| `cta-banner` | pass | B-preview | c13f7b1 |
| `metric-dashboard-row` | pass | B-preview | c13f7b1 |
| `color-swatch` | pass | B-preview | c13f7b1 |
| `stats-counter` | pass | B-preview | c13f7b1 |
| `flip-digit-countdown` | pass | B-preview | c13f7b1 |
| `range-input-image-compare` | pass | no (v5 only) | — |
| `definition-tooltip` | pass | B-preview | c13f7b1 |
| `logo-and-newsletter-footer` | pass | B-preview | c13f7b1 |
| `gradient-fade-divider` | pass | C-blank | 0e1f100 |
| `content-placeholder-skeleton` | pass | C-blank | 0e1f100 |
| `dot-grid-pattern-background` | pass | C-blank | 0e1f100 |
| `image-carousel-slide` | pass | no (v5 only) | — |
| `video-speed-control-bar` | pass | B-preview | c13f7b1 |
| `event-countdown-card` | pass | B-preview | c13f7b1 |
| `organizational-chart-row` | pass | B-preview | c13f7b1 |
| `four-column-footer-with-newsletter` | pass | B-preview | c13f7b1 |

## Not repaired — needs a person (manual review, 12)

See `DEFECT_LEDGER.md` (class `manual-review`) for the reason per ID: logotype placeholders (2), disabled controls exempt from 1.4.3 (4), decorative watermark numeral (1), deliberate reduced-motion alternatives (4), print-only header (1).

## Full list (159)

| ID | Workstream(s) | Commit(s) (measured) | Known open |
|---|---|---|---|
| `3d-coverflow-carousel` | B-preview | c13f7b1 | — |
| `activity-feed-panel` | B-export | 4bbf1e5 | — |
| `activity-feed-stream` | D-contrast | 6e47e09 | — |
| `agenda-list-view` | B-preview | c13f7b1 | — |
| `animated-gradient-line` | C-blank | 0e1f100 | controls |
| `annual-billing-toggle` | D-names | 6e47e09 | — |
| `api-keys-manager` | B-preview | c13f7b1 | — |
| `app-download-footer` | D-contrast | 6e47e09 | — |
| `aurora-hero` | D-motion | 6e47e09 | — |
| `big-text-ticker` | B-preview | c13f7b1 | — |
| `blog-list` | D-contrast | 6e47e09 | — |
| `blog-list-row` | D-contrast | 6e47e09 | — |
| `boxed-countdown-to-date` | B-preview | c13f7b1 | — |
| `capsule-tab-group` | B-preview | c13f7b1 | — |
| `card-carousel` | B-preview | c13f7b1 | — |
| `cart-item` | D-contrast | 6e47e09 | — |
| `cart-line-item-with-saved-for-later` | B-preview | c13f7b1 | — |
| `center-glow-divider` | C-blank | 0e1f100 | — |
| `centered-logo-navbar` | B-preview | c13f7b1 | — |
| `centered-simple-footer` | D-contrast | 6e47e09 | — |
| `changelog-entry` | D-contrast | 6e47e09 | — |
| `chat-bubble` | D-contrast | 6e47e09 | — |
| `chat-bubble-with-timestamp` | D-contrast | 6e47e09 | — |
| `click-popover` | B-preview | c13f7b1 | — |
| `click-to-open-modal` | D-contrast | 6e47e09 | — |
| `color-swatch` | B-preview | c13f7b1 | — |
| `coming-soon-placeholder` | B-preview | c13f7b1 | — |
| `content-placeholder-skeleton` | C-blank | 0e1f100 | — |
| `content-skeleton-loader` | C-blank | 0e1f100 | controls |
| `cookie-preference-dialog` | D-names | 6e47e09 | — |
| `cookie-preference-panel` | D-names | 6e47e09 | — |
| `cta-banner` | B-preview | c13f7b1 | — |
| `cta-with-stats` | B-preview | c13f7b1 | — |
| `cursor-pagination` | D-contrast | 6e47e09 | — |
| `danger-zone` | D-contrast | 6e47e09 | — |
| `date-range-picker-row` | B-preview | c13f7b1 | — |
| `date-range-selector` | B-preview | c13f7b1 | — |
| `definition-tooltip` | B-preview | c13f7b1 | — |
| `device-frame-video` | B-export | 4bbf1e5+c13f7b1 | — |
| `dot-grid-pattern-background` | C-blank | 0e1f100 | — |
| `dual-panel-hero` | B-preview | c13f7b1+ff37b59 | — |
| `email-subscription-footer` | B-preview | c13f7b1 | — |
| `empty-inbox-state` | B-export | 4bbf1e5 | — |
| `event-countdown-card` | B-preview | c13f7b1 | — |
| `faded-edge-divider` | C-blank | 0e1f100 | — |
| `fading-quote-carousel` | B-export | 4bbf1e5 | — |
| `first-project-empty-state` | B-export | 4bbf1e5 | — |
| `flip-card-countdown` | D-contrast | 6e47e09 | — |
| `flip-digit-countdown` | B-preview | c13f7b1 | — |
| `floating-dock-navbar` | B-preview | c13f7b1 | — |
| `four-column-footer-with-newsletter` | B-preview | c13f7b1 | — |
| `four-direction-tooltips` | B-preview | c13f7b1 | — |
| `frosted-glass-plan-card` | B-preview | c13f7b1 | — |
| `glass-icon-dock` | B-preview | c13f7b1 | — |
| `glass-login-panel` | B-preview | c13f7b1 | — |
| `glass-navigation-pill` | B-preview | c13f7b1 | — |
| `glass-pricing-card` | B-preview | c13f7b1 | — |
| `glassmorphism-card` | B-preview | c13f7b1 | — |
| `gradient-divider` | C-blank | 0e1f100 | — |
| `gradient-fade-divider` | C-blank | 0e1f100 | — |
| `gradient-headline-hero` | B-preview | c13f7b1 | — |
| `gradient-line-divider` | C-blank | 0e1f100 | — |
| `gradient-text-scroll-fill` | D-contrast | 6e47e09 | — |
| `horizontal-timeline` | D-contrast | 6e47e09 | — |
| `infinite-scroll-trigger` | D-contrast | 6e47e09 | — |
| `inline-alert-notification` | B-preview | c13f7b1 | — |
| `interactive-step-wizard` | B-export | 4bbf1e5 | — |
| `labeled-switch-with-description` | D-names | 6e47e09 | — |
| `live-chat-widget-launcher` | D-contrast | 6e47e09 | — |
| `logo-and-newsletter-footer` | B-preview | c13f7b1 | — |
| `logo-cloud-grid` | B-preview | c13f7b1 | — |
| `logo-wall-social-proof` | B-preview | c13f7b1 | — |
| `magic-link-login` | B-export | 4bbf1e5 | — |
| `mega-menu` | B-preview | c13f7b1 | — |
| `metric-cards-row` | B-preview | c13f7b1 | — |
| `metric-dashboard-row` | B-preview | c13f7b1 | — |
| `minimal-centered-footer` | D-contrast | 6e47e09 | — |
| `minimal-centered-hero` | B-preview | c13f7b1 | — |
| `minimal-footer` | D-contrast | 6e47e09 | — |
| `minimal-text-hero` | B-preview | c13f7b1 | — |
| `mobile-bottom-sheet` | D-contrast | 6e47e09 | — |
| `month-event-calendar` | D-contrast | 6e47e09 | — |
| `morphing-blob-duo` | B-preview | c13f7b1 | — |
| `multi-step-form` | B-export | 4bbf1e5 | — |
| `neumorphic-card` | B-preview | c13f7b1 | — |
| `new-year-countdown` | B-preview | c13f7b1 | — |
| `new-year-countdown-hero` | B-preview | c13f7b1 | — |
| `newsletter-footer` | B-preview | c13f7b1 | — |
| `newsletter-opt-in-bar` | B-preview | c13f7b1 | — |
| `newsletter-signup-footer` | B-preview | c13f7b1 | — |
| `newsletter-signup-inline` | B-preview | c13f7b1 | — |
| `newsletter-signup-strip` | B-preview | c13f7b1 | — |
| `no-results-found` | D-contrast | 6e47e09 | — |
| `no-search-results-state` | B-export | 4bbf1e5 | — |
| `not-found-404-page` | D-contrast | 6e47e09 | — |
| `notification-preference-row` | D-names | 6e47e09 | — |
| `notification-settings-row` | D-names | 6e47e09 | — |
| `offline-error-state` | B-export | 4bbf1e5 | — |
| `organizational-chart-row` | B-preview | c13f7b1 | — |
| `payment-method-selector` | B-preview | c13f7b1 | — |
| `phone-verification-with-sms-code` | B-preview | c13f7b1 | — |
| `price-range-filter` | harness-css-valid | 714880a (engine only) | — |
| `pricing-slider-calculator` | B-export | 4bbf1e5 | — |
| `printable-certificate` | B-preview | c13f7b1 | — |
| `printable-invoice` | B-preview | c13f7b1 | — |
| `privacy-dashboard-controls` | D-names | 6e47e09 | — |
| `process-arrow-steps` | B-preview | c13f7b1 | — |
| `product-image-gallery` | D-names | 6e47e09 | — |
| `product-rating-stars-display` | D-contrast | 6e47e09 | — |
| `progress-bar-indeterminate` | C-blank | 0e1f100 | controls |
| `progress-bar-loader` | C-blank | 0e1f100 | controls |
| `progress-goal-tracker` | B-export | 4bbf1e5 | — |
| `progress-steps-bar` | D-contrast | 6e47e09 | — |
| `quick-product-preview` | B-preview | c13f7b1 | — |
| `rating-summary-bars` | B-export | 4bbf1e5 | — |
| `rising-placeholder-field` | D-contrast | 6e47e09 | — |
| `sawtooth-section-break` | C-blank | 0e1f100 | — |
| `searchable-dropdown` | B-preview+D-names | c13f7b1 | — |
| `server-error-500-page` | D-contrast | 6e47e09 | — |
| `settings-toggle-row` | D-names | 6e47e09 | — |
| `share-sheet-modal` | B-preview | c13f7b1 | — |
| `show-differences-only-toggle` | B-preview | c13f7b1 | — |
| `sign-in-card` | B-export | 4bbf1e5 | — |
| `sign-up-with-password-strength` | B-export | 4bbf1e5 | — |
| `single-offer-price-card` | B-export+D-contrast | 4bbf1e5+c13f7b1 | — |
| `sitemap-footer-layout` | B-preview | c13f7b1 | — |
| `skeleton-text-block` | C-blank | 0e1f100 | controls |
| `skeleton-text-lines` | C-blank | 0e1f100 | controls |
| `slide-in-from-sides` | B-preview | c13f7b1 | — |
| `sliding-underline-nav` | B-preview | c13f7b1 | — |
| `social-share-row` | D-contrast | 6e47e09 | — |
| `soft-edge-separator` | C-blank | 0e1f100 | — |
| `sortable-table-header` | B-preview | c13f7b1 | — |
| `state-label-toggle` | D-names | 6e47e09 | — |
| `stats-counter` | B-preview | c13f7b1 | — |
| `styled-range-slider` | harness-css-valid | 714880a (engine only) | — |
| `switch-with-label` | D-contrast | 6e47e09 | — |
| `tab-bar` | B-preview | c13f7b1 | — |
| `tab-navigation-with-badge` | B-preview | c13f7b1 | — |
| `team-grid-gallery` | B-preview | c13f7b1 | — |
| `team-invite-card` | B-preview | c13f7b1 | — |
| `testimonial-card-with-stars` | B-export | 4bbf1e5 | — |
| `text-divider` | D-contrast | 6e47e09 | — |
| `text-skeleton` | C-blank | 0e1f100 | — |
| `three-column-equal-grid` | B-preview | c13f7b1 | — |
| `three-column-feature-cards` | B-preview | c13f7b1 | — |
| `three-way-theme-switch` | D-contrast | 6e47e09 | — |
| `triple-feature-showcase` | B-preview | c13f7b1 | — |
| `two-factor-code-input` | B-preview | c13f7b1 | — |
| `two-step-opt-in-popup` | D-contrast | 6e47e09 | — |
| `underline-tab-nav` | B-preview | c13f7b1 | — |
| `unread-message-indicator` | B-preview | c13f7b1 | — |
| `user-profile-card` | D-contrast | 6e47e09 | — |
| `variable-weight-wave-text` | harness-css-valid | 714880a (engine only) | — |
| `vertical-tab-group` | B-preview | c13f7b1 | — |
| `vertical-timeline` | B-export | 4bbf1e5 | — |
| `video-speed-control-bar` | B-preview | c13f7b1 | — |
| `wavy-section-divider-animated` | D-motion | 6e47e09 | — |
| `welcome-screen` | D-contrast | 6e47e09 | — |

---

# Update — checkpoint 2 (your findings on `bfb6ede`)

Three commits follow the checkpoint you tested. Nothing earlier was rewritten.
- **Regression evidence** `ede9221`: the full 2,186 rerun (2,083 pass / 103 fail, 0 regressions, contract 0/0 in all 5 stages). No component changes.
- **Checkpoint 2**: 10 recipe IDs repaired from your findings. See `CHECKPOINT2_CODEX03_FINDINGS.md` for the per-finding reconciliation and before/after evidence. The SHA is in `REPAIR_COMMIT_MANIFEST.md` and in my report.
- A docs commit after it (register, manifest).

Your result on Notification Settings (resolved) is recorded as yours. I have not marked anything as accepted.

## Step-by-step acceptance for checkpoint 2

Run in an isolated checkout. Never use port 8080 or the rehearsal worktree.

1. `git fetch origin && git worktree add ../codely-acc2 origin/claude/phase11-stabilization && cd ../codely-acc2`, then link or install `node_modules`.
2. IDs are intact: `node -e "const i=require('./tools/quality/lib/inventory.js').loadInventory('.');console.log(i.components.length,new Set(i.components.map(c=>c.id)).size)"` → `2186 2186`.
3. Only the 10 IDs changed against the regression checkpoint: `git diff --stat ede9221 HEAD -- 'recipes-*.js'` (7 files). Compare fingerprints with `commit-fingerprints.json` if you wish.
4. Six widths + export + contract for the 10 IDs:
   `node tools/quality/engine.js --ids user-menu-dropdown,magnetic-buttons,circular-stat-rings,inline-date-picker,collapsible-print-preview,blurred-circle-accents,cinematic-overlay-hero,embed-video-frame,floating-orbs-animation,social-share-row --workers 3 --out work/quality/acc2`
   Expected: 8 pass. 2 fail on checks outside this checkpoint: `inline-date-picker` contrast (manual review) and `floating-orbs-animation` controls (SYS-03, Codex 02). Contract 0/0.
5. In-app frames, the gap your harness found: `node tools/quality/probes/inapp-frames.js . work/quality/acc2/inapp.json --ids <same 10> --appw 320,360,390,1440 --drawer 266,270,306,310,336,340` → 0 overflow everywhere (before: magnetic-buttons up to 25px, circular-stat-rings 11px, user-menu-dropdown 2px).
6. Keyboard: `node tools/quality/probes/datepicker-keyboard.js recipes-14.js work/quality/acc2/kb.json` → `focusLost:false`. Also try it by hand: Tab into the grid, then use the arrow keys across past dates and press Enter.
7. Print: `node tools/quality/probes/print-check.js . work/quality/acc2/print` → `openDuringPrint:[true]`, `onScreenOpenAfterPrint:false`, and the PDF contains the section text. Also try the browser's own Print → Save as PDF with the section closed.
8. Your own harness: re-run your 168 targeted checks and the 14 previews at all six widths. The 4 clipped previews now have a real root width (272–600px).
9. Regression for everything I touched: `npm run e2e:stabilization` (168 IDs; `knownOpen` lists only the open controls/contrast items), plus `npm run check`, `npm run lint`, `npm test` and `npm run e2e:repairs`.
10. Record your verdict per ID in **your** ledger. I don't write to it.

## Collapsible Print Preview: owner's six criteria (2026-12-18)

The owner approved "print everything expanded" with six criteria: all sections expanded in print, screen state unchanged, nothing clipped, duplicated or missing, correct multi-page pagination, keyboard and accessibility, and the same behaviour in standalone exports. My measured result is **all six pass after the change, and criteria 1, 3, 4 and 6 fail before it**. See the table in `CHECKPOINT2_CODEX03_FINDINGS.md`.

To reproduce:
`node tools/quality/probes/print-acceptance.js . work/quality/acc2/print` (needs `pdftotext` on PATH). It prints one line per place (preview, export, zip, stress) with c1–c5, then c6.

Please also check by hand:
1. Open the standalone export (`index.html`) with the section closed and use the browser's Print → Save as PDF. The body text should be in the PDF.
2. After closing the print dialog, the section should still be closed.
3. Try it once with the section open; it should stay open.

The summary label is not printed by the original design; the owner can ask for it.

### Print titles (owner decision, 2026-12-18)

Section titles now print as headings (print-only; the screen is unchanged). Please check:
1. `node tools/quality/probes/print-acceptance.js . work/quality/acc2/print` → c1–c6 pass, each title printed once, before its body and on the same page.
2. `node tools/quality/probes/print-orphan-sweep.js work/quality/acc2/print` (optionally `940 1010 2`) → 0 orphaned.
3. In a real browser: Print → Save as PDF with sections closed. Each title should appear once as a heading above its text, with no ▸ marker.
