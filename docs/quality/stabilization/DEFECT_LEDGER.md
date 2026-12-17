# Deduplicated defect ledger — Phase 11 stabilization

Claude 01 (acting lead), 2026-12-17. One row per **unique component ID** from the 259 IDs that failed the 2,186-component coverage run. Re-measured by the full rerun on `claude/phase11-stabilization` (stages 1–3 at 3713df5, stages 4–5 at bfb6ede; identical component fingerprints). Machine-readable: `DEFECT_LEDGER.csv` / `.json` (`tools/quality/stabilization-ledger.js`). This is **not** Codex 03's ledger and was not written into it. "Automated pass" means candidate evidence, not acceptance.

Columns (CSV): id, stage, checksFailed (before), checksCount, viewports, measurement, fingerprintBefore, class, owner, status, workstreams, repairCommit (measured from fingerprints), fingerprintAfter, checksFailedAfter, note, evidenceBefore, evidenceAfter.

## Totals

| Class | IDs |
|---|---|
| component-defect | 150 |
| shared-subsystem SYS-03 (motion controls) | 78 |
| component-defect + SYS-03 controls open | 6 |
| manual-review | 12 |
| engine-or-app-defect (rid() leading dash) | 3 |
| prior-candidate-repair (c073d3f; coverage ran without it) | 3 |
| harness-defect | 7 |
| **Total unique IDs** | **259** |

| Status after | IDs |
|---|---|
| automated pass | 156 |
| open | 87 |
| open: manual review | 12 |
| open: harness false positive | 4 |

Overlaps (IDs with more than one failing check before): 9 with two checks, 3 rid IDs with 13. Counted once each above.

## Pilot discrepancy (21 vs 25)

The pilot's v1 run classified 21 failing IDs and v3 23. mini-sparkline-stat and stacked-bar-chart failed only in v1; fading-quote-carousel, vertical-timeline, empty-inbox-state and sign-in-card only in v3; css-masonry-columns and animated-topography-lines were harness issues that pass in coverage. The figure 25 counted check-level classifications, not unique IDs. Every one of those IDs is in this ledger, once, with its coverage-run result.

## All rows

| ID | Before | Class | Status after | Commit(s) | Note |
|---|---|---|---|---|---|
| `3d-coverflow-carousel` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | c13f7b1 |  |
| `activity-feed-panel` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | 4bbf1e5 |  |
| `activity-feed-stream` | contrast | component-defect | automated pass (candidate, awaiting Codex 03) | 6e47e09 |  |
| `agenda-list-view` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | c13f7b1 |  |
| `animated-border-glow-card` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `animated-border-pulse` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `animated-counter-display` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `animated-counter-number` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `animated-dots-background` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `animated-gradient-line` | nonzero-size+controls | component-defect + SYS-03 controls open | open (controls) | 0e1f100 |  |
| `animated-pulse-dot-badge` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `animated-submit-button` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `annual-billing-toggle` | accessible-names | component-defect | automated pass (candidate, awaiting Codex 03) | 6e47e09 |  |
| `api-keys-manager` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | c13f7b1 |  |
| `app-download-footer` | contrast | component-defect | automated pass (candidate, awaiting Codex 03) | 6e47e09 |  |
| `appointment-time-slot-picker` | contrast | manual-review | open: manual review (contrast) | — | Measured slots are disabled (booked) buttons; exempt from 1.4.3 |
| `as-featured-in-strip` | id-unique+preview-render+nonzero-size+no-h-overflow+css-valid+js-runtime+accessible-names+contrast+reduced-motion+clipboard+standalone-export+zip-parity+controls | engine-or-app-defect (rid() leading dash) | open (id-unique+preview-render+nonzero-size+no-h-overflow+css-valid+js-runtime+accessible-names+contrast+reduced-motion+clipboard+standalone-export+zip-parity+controls) | — |  |
| `async-submit-button` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `aurora-borealis-background` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `aurora-gradient-bands` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `aurora-hero` | reduced-motion | component-defect | automated pass (candidate, awaiting Codex 03) | 6e47e09 |  |
| `big-text-ticker` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | c13f7b1 |  |
| `blog-list` | contrast | component-defect | automated pass (candidate, awaiting Codex 03) | 6e47e09 |  |
| `blog-list-row` | contrast | component-defect | automated pass (candidate, awaiting Codex 03) | 6e47e09 |  |
| `bottom-loader-scroll` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `bouncing-dot-spinner` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `boxed-countdown-to-date` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | c13f7b1 |  |
| `brand-accent-spinner` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `business-card-layout` | no-h-overflow | prior-candidate-repair (c073d3f; coverage ran without it) | automated pass (candidate, awaiting Codex 03) | c073d3f |  |
| `capsule-tab-group` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | c13f7b1 |  |
| `card-carousel` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | c13f7b1 |  |
| `card-content-skeleton` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `card-shimmer-skeleton` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `cart-item` | contrast | component-defect | automated pass (candidate, awaiting Codex 03) | 6e47e09 |  |
| `cart-line-item-with-saved-for-later` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | c13f7b1 |  |
| `center-fade-gradient-rule` | nonzero-size | prior-candidate-repair (c073d3f; coverage ran without it) | automated pass (candidate, awaiting Codex 03) | c073d3f |  |
| `center-glow-divider` | nonzero-size | component-defect | automated pass (candidate, awaiting Codex 03) | 0e1f100 |  |
| `centered-logo-navbar` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | c13f7b1 |  |
| `centered-simple-footer` | contrast | component-defect | automated pass (candidate, awaiting Codex 03) | 6e47e09 |  |
| `changelog-entry` | contrast | component-defect | automated pass (candidate, awaiting Codex 03) | 6e47e09 |  |
| `chat-bubble` | contrast | component-defect | automated pass (candidate, awaiting Codex 03) | 6e47e09 |  |
| `chat-bubble-with-timestamp` | contrast | component-defect | automated pass (candidate, awaiting Codex 03) | 6e47e09 |  |
| `chat-composing-dots` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `chat-typing-dots-indicator` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `circular-spinner-with-label` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `click-popover` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | c13f7b1 |  |
| `click-to-open-modal` | contrast | component-defect | automated pass (candidate, awaiting Codex 03) | 6e47e09 |  |
| `color-swatch` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | c13f7b1 |  |
| `coming-soon-placeholder` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | c13f7b1 |  |
| `content-fade-transition` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `content-placeholder-skeleton` | nonzero-size | component-defect | automated pass (candidate, awaiting Codex 03) | 0e1f100 |  |
| `content-skeleton-loader` | nonzero-size+controls | component-defect + SYS-03 controls open | open (controls) | 0e1f100 |  |
| `cookie-preference-dialog` | accessible-names | component-defect | automated pass (candidate, awaiting Codex 03) | 6e47e09 |  |
| `cookie-preference-panel` | accessible-names | component-defect | automated pass (candidate, awaiting Codex 03) | 6e47e09 |  |
| `cta-banner` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | c13f7b1 |  |
| `cta-with-stats` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | c13f7b1 |  |
| `cursor-pagination` | contrast | component-defect | automated pass (candidate, awaiting Codex 03) | 6e47e09 |  |
| `cursor-sparkle-trail` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `danger-zone` | contrast | component-defect | automated pass (candidate, awaiting Codex 03) | 6e47e09 |  |
| `date-range-picker` | contrast | manual-review | open: manual review (contrast) | — | Measured days are disabled buttons (inactive UI components are exempt from 1.4.3) |
| `date-range-picker-row` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | c13f7b1 |  |
| `date-range-selector` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | c13f7b1 |  |
| `deal-countdown-strip` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `definition-tooltip` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | c13f7b1 |  |
| `device-frame-video` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | 4bbf1e5+c13f7b1 |  |
| `dna-helix-loader` | reduced-motion | manual-review | open: manual review (reduced-motion) | — | Deliberate reduced-motion alternative: slowed to 6s but still translates 50px; recommend opacity-only fallback |
| `dot-grid-pattern-background` | nonzero-size | component-defect | automated pass (candidate, awaiting Codex 03) | 0e1f100 |  |
| `dual-panel-hero` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | c13f7b1+ff37b59 |  |
| `email-subscription-footer` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | c13f7b1 |  |
| `empty-inbox-state` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | 4bbf1e5 |  |
| `endless-scroll-loader` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `event-countdown-card` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | c13f7b1 |  |
| `fade-in-up-section` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `fade-up-stagger-group` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `faded-edge-divider` | nonzero-size | component-defect | automated pass (candidate, awaiting Codex 03) | 0e1f100 |  |
| `fading-quote-carousel` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | 4bbf1e5 |  |
| `file-type-icon-set` | contrast | harness-defect | open: harness false positive (contrast) | — | Contrast probe cannot see the coloured badge layer behind the label (screenshot: ink on colour) |
| `first-project-empty-state` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | 4bbf1e5 |  |
| `flip-card-countdown` | contrast | component-defect | automated pass (candidate, awaiting Codex 03) | 6e47e09 |  |
| `flip-digit-countdown` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | c13f7b1 |  |
| `floating-dock-navbar` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | c13f7b1 |  |
| `floating-orbs-animation` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `floating-particle-dots` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `four-column-footer-with-newsletter` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | c13f7b1 |  |
| `four-direction-tooltips` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | c13f7b1 |  |
| `frosted-glass-plan-card` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | c13f7b1 |  |
| `ghost-content-card` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `glass-icon-dock` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | c13f7b1 |  |
| `glass-login-panel` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | c13f7b1 |  |
| `glass-navigation-pill` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | c13f7b1 |  |
| `glass-pricing-card` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | c13f7b1 |  |
| `glassmorphism-card` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | c13f7b1 |  |
| `gradient-border-feature-card` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `gradient-border-info-card` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `gradient-divider` | nonzero-size | component-defect | automated pass (candidate, awaiting Codex 03) | 0e1f100 |  |
| `gradient-fade-divider` | nonzero-size | component-defect | automated pass (candidate, awaiting Codex 03) | 0e1f100 |  |
| `gradient-headline-hero` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | c13f7b1 |  |
| `gradient-line-divider` | nonzero-size | component-defect | automated pass (candidate, awaiting Codex 03) | 0e1f100 |  |
| `gradient-mesh-hero-section` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `gradient-pill-button-group` | contrast | harness-defect | open: harness false positive (contrast) | — | Contrast probe cannot see the gradient indicator behind the active label (screenshot) |
| `gradient-text-heading` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `gradient-text-scroll-fill` | contrast | component-defect | automated pass (candidate, awaiting Codex 03) | 6e47e09 |  |
| `gradient-wave-background` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `guided-feature-callout` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `horizontal-timeline` | contrast | component-defect | automated pass (candidate, awaiting Codex 03) | 6e47e09 |  |
| `infinite-scroll-content` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `infinite-scroll-loader` | reduced-motion | manual-review | open: manual review (reduced-motion) | — | Deliberate reduced-motion alternative: status spinner slowed to 2s; essential-motion decision |
| `infinite-scroll-trigger` | contrast | component-defect | automated pass (candidate, awaiting Codex 03) | 6e47e09 |  |
| `inline-alert-notification` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | c13f7b1 |  |
| `inline-date-picker` | contrast | manual-review | open: manual review (contrast) | — | Measured days are disabled buttons (inactive UI components are exempt from 1.4.3) |
| `integrations-orbit` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `interactive-step-wizard` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | 4bbf1e5 |  |
| `labeled-switch-with-description` | accessible-names | component-defect | automated pass (candidate, awaiting Codex 03) | 6e47e09 |  |
| `lazy-image-placeholder` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `left-entrance-panel` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `left-entry-slide` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `like-heart-animation` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `live-chat-widget-launcher` | contrast | component-defect | automated pass (candidate, awaiting Codex 03) | 6e47e09 |  |
| `logo-and-newsletter-footer` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | c13f7b1 |  |
| `logo-cloud-grid` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | c13f7b1 |  |
| `logo-marquee` | contrast | manual-review | open: manual review (contrast) | — | Logotype placeholders (WCAG 1.4.3 logotype exception); needs a person to decide if placeholder text reads as content |
| `logo-strip-with-caption` | contrast | manual-review | open: manual review (contrast) | — | Logotype placeholders (WCAG 1.4.3 logotype exception), large 22px/800 text at 2.47:1 |
| `logo-wall-social-proof` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | c13f7b1 |  |
| `magic-link-login` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | 4bbf1e5 |  |
| `mega-menu` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | c13f7b1 |  |
| `mesh-gradient-blob` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `metric-cards-row` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | c13f7b1 |  |
| `metric-dashboard-row` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | c13f7b1 |  |
| `milestone-progress-track` | contrast | harness-defect | open: harness false positive (contrast) | — | Label is positioned outside the lime dot; probe used the ancestor background (screenshot) |
| `minimal-centered-footer` | contrast | component-defect | automated pass (candidate, awaiting Codex 03) | 6e47e09 |  |
| `minimal-centered-hero` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | c13f7b1 |  |
| `minimal-footer` | contrast | component-defect | automated pass (candidate, awaiting Codex 03) | 6e47e09 |  |
| `minimal-text-hero` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | c13f7b1 |  |
| `mobile-bottom-sheet` | contrast | component-defect | automated pass (candidate, awaiting Codex 03) | 6e47e09 |  |
| `month-event-calendar` | contrast | component-defect | automated pass (candidate, awaiting Codex 03) | 6e47e09 |  |
| `morphing-blob-duo` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | c13f7b1 |  |
| `multi-step-form` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | 4bbf1e5 |  |
| `neumorphic-card` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | c13f7b1 |  |
| `new-year-countdown` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | c13f7b1 |  |
| `new-year-countdown-hero` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | c13f7b1 |  |
| `newsletter-footer` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | c13f7b1 |  |
| `newsletter-opt-in-bar` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | c13f7b1 |  |
| `newsletter-signup-footer` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | c13f7b1 |  |
| `newsletter-signup-inline` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | c13f7b1 |  |
| `newsletter-signup-strip` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | c13f7b1 |  |
| `no-results-found` | contrast | component-defect | automated pass (candidate, awaiting Codex 03) | 6e47e09 |  |
| `no-search-results-state` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | 4bbf1e5 |  |
| `not-found-404-page` | contrast | component-defect | automated pass (candidate, awaiting Codex 03) | 6e47e09 |  |
| `notification-preference-row` | accessible-names | component-defect | automated pass (candidate, awaiting Codex 03) | 6e47e09 |  |
| `notification-settings-row` | accessible-names | component-defect | automated pass (candidate, awaiting Codex 03) | 6e47e09 |  |
| `numbered-step-card` | contrast | manual-review | open: manual review (contrast) | — | Ghost watermark numeral (70px, 1.35:1). Designer decision: decorative (aria-hidden + visible step label) or raise to 3:1 (alpha .4) |
| `offline-error-state` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | 4bbf1e5 |  |
| `online-now-counter` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `online-users-pulse` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `or-text-divider` | id-unique+preview-render+nonzero-size+no-h-overflow+css-valid+js-runtime+accessible-names+contrast+reduced-motion+clipboard+standalone-export+zip-parity+controls | engine-or-app-defect (rid() leading dash) | open (id-unique+preview-render+nonzero-size+no-h-overflow+css-valid+js-runtime+accessible-names+contrast+reduced-motion+clipboard+standalone-export+zip-parity+controls) | — |  |
| `orbit-dots-loader` | reduced-motion | manual-review | open: manual review (reduced-motion) | — | Deliberate reduced-motion alternative: spin replaced by an opacity fade (non-vestibular) |
| `organizational-chart-row` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | c13f7b1 |  |
| `payment-method-selector` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | c13f7b1 |  |
| `phone-verification-with-sms-code` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | c13f7b1 |  |
| `pill-segmented-tabs` | contrast | harness-defect | open: harness false positive (contrast) | — | Contrast probe cannot see the sliding indicator layer behind the active label (screenshot: ink on lime) |
| `placeholder-card-shell` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `price-range-filter` | css-valid | harness-defect | automated pass (candidate, awaiting Codex 03) | 714880a | ::-moz-range-thumb rule dropped by Chromium by design; engine fixed in 714880a |
| `pricing-slider-calculator` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | 4bbf1e5 |  |
| `print-page-header` | nonzero-size+standalone-export | manual-review | open: manual review (nonzero-size+standalone-export) | — | Print-only by design (display:none on screen, @media print shows it); engine has no print-media check |
| `printable-certificate` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | c13f7b1 |  |
| `printable-invoice` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | c13f7b1 |  |
| `privacy-dashboard-controls` | accessible-names | component-defect | automated pass (candidate, awaiting Codex 03) | 6e47e09 |  |
| `process-arrow-steps` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | c13f7b1 |  |
| `processing-state-button` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `product-image-gallery` | accessible-names | component-defect | automated pass (candidate, awaiting Codex 03) | 6e47e09 |  |
| `product-rating-stars-display` | contrast | component-defect | automated pass (candidate, awaiting Codex 03) | 6e47e09 |  |
| `progress-bar-indeterminate` | nonzero-size+controls | component-defect + SYS-03 controls open | open (controls) | 0e1f100 |  |
| `progress-bar-loader` | nonzero-size+controls | component-defect + SYS-03 controls open | open (controls) | 0e1f100 |  |
| `progress-goal-tracker` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | 4bbf1e5 |  |
| `progress-steps-bar` | contrast | component-defect | automated pass (candidate, awaiting Codex 03) | 6e47e09 |  |
| `pulse-dot-loader` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `pulsing-dot-loader` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `pulsing-fresh-badge` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `pulsing-glow-orb` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `quick-product-preview` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | c13f7b1 |  |
| `rainbow-rim-card` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `rating-summary-bars` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | 4bbf1e5 |  |
| `realtime-user-pulse` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `ripple-effect-button` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `rising-placeholder-field` | contrast | component-defect | automated pass (candidate, awaiting Codex 03) | 6e47e09 |  |
| `rotate-in-card` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `rotating-words-headline` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `sawtooth-section-break` | nonzero-size | component-defect | automated pass (candidate, awaiting Codex 03) | 0e1f100 |  |
| `scale-bounce-entrance` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `scale-fade-in-card` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `searchable-dropdown` | no-h-overflow+accessible-names | component-defect | automated pass (candidate, awaiting Codex 03) | c13f7b1 |  |
| `sequential-fade-in-grid` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `server-error-500-page` | contrast | component-defect | automated pass (candidate, awaiting Codex 03) | 6e47e09 |  |
| `settings-toggle-row` | accessible-names | component-defect | automated pass (candidate, awaiting Codex 03) | 6e47e09 |  |
| `share-sheet-modal` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | c13f7b1 |  |
| `shimmer-loading-button` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `shimmer-placeholder-card` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `show-differences-only-toggle` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | c13f7b1 |  |
| `sign-in-card` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | 4bbf1e5 |  |
| `sign-up-with-password-strength` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | 4bbf1e5 |  |
| `single-offer-price-card` | no-h-overflow+contrast | component-defect | automated pass (candidate, awaiting Codex 03) | 4bbf1e5+c13f7b1 |  |
| `sitemap-footer-layout` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | c13f7b1 |  |
| `six-digit-verification-entry` | no-h-overflow | prior-candidate-repair (c073d3f; coverage ran without it) | automated pass (candidate, awaiting Codex 03) | c073d3f |  |
| `size-and-colour-picker` | contrast | manual-review | open: manual review (contrast) | — | XS is a disabled, struck-through out-of-stock size; exempt from 1.4.3 |
| `skeleton-text-block` | nonzero-size+controls | component-defect + SYS-03 controls open | open (controls) | 0e1f100 |  |
| `skeleton-text-lines` | nonzero-size+controls | component-defect + SYS-03 controls open | open (controls) | 0e1f100 |  |
| `slide-in-from-left` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `slide-in-from-sides` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | c13f7b1 |  |
| `slide-up-reveal-card` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `sliding-underline-nav` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | c13f7b1 |  |
| `social-share-row` | contrast | component-defect | automated pass (candidate, awaiting Codex 03) | 6e47e09 |  |
| `soft-edge-separator` | nonzero-size | component-defect | automated pass (candidate, awaiting Codex 03) | 0e1f100 |  |
| `sortable-table-header` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | c13f7b1 |  |
| `sound-on-vsl-banner` | id-unique+preview-render+nonzero-size+no-h-overflow+css-valid+js-runtime+accessible-names+contrast+reduced-motion+clipboard+standalone-export+zip-parity+controls | engine-or-app-defect (rid() leading dash) | open (id-unique+preview-render+nonzero-size+no-h-overflow+css-valid+js-runtime+accessible-names+contrast+reduced-motion+clipboard+standalone-export+zip-parity+controls) | — |  |
| `spinner-ring-loader` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `square-grid-pulse-loader` | reduced-motion | manual-review | open: manual review (reduced-motion) | — | Deliberate reduced-motion alternative: pulse slowed to 4s; essential-motion decision |
| `stacked-alert-toasts` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `stagger-fade-grid` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `stagger-fade-in-cards` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `state-label-toggle` | accessible-names | component-defect | automated pass (candidate, awaiting Codex 03) | 6e47e09 |  |
| `stats-counter` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | c13f7b1 |  |
| `styled-range-slider` | css-valid | harness-defect | automated pass (candidate, awaiting Codex 03) | 714880a | ::-moz-range-thumb rule dropped by Chromium by design; engine fixed in 714880a |
| `submit-processing-button` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `success-toast-notification` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `switch-with-label` | contrast | component-defect | automated pass (candidate, awaiting Codex 03) | 6e47e09 |  |
| `tab-bar` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | c13f7b1 |  |
| `tab-navigation-with-badge` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | c13f7b1 |  |
| `table-row-skeleton` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `team-grid-gallery` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | c13f7b1 |  |
| `team-invite-card` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | c13f7b1 |  |
| `testimonial-card-with-stars` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | 4bbf1e5 |  |
| `text-divider` | contrast | component-defect | automated pass (candidate, awaiting Codex 03) | 6e47e09 |  |
| `text-skeleton` | nonzero-size | component-defect | automated pass (candidate, awaiting Codex 03) | 0e1f100 |  |
| `three-column-equal-grid` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | c13f7b1 |  |
| `three-column-feature-cards` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | c13f7b1 |  |
| `three-dot-loader` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `three-way-theme-switch` | contrast | component-defect | automated pass (candidate, awaiting Codex 03) | 6e47e09 |  |
| `ticket-availability-timer` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `trail-sparkle-effect` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `triple-feature-showcase` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | c13f7b1 |  |
| `two-factor-code-input` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | c13f7b1 |  |
| `two-step-opt-in-popup` | contrast | component-defect | automated pass (candidate, awaiting Codex 03) | 6e47e09 |  |
| `typewriter-heading` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `typewriter-heading-effect` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `typewriter-label-text` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `typewriter-text-effect` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `typing-animation-headline` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `typing-indicator-dots` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `underline-tab-nav` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | c13f7b1 |  |
| `unread-message-indicator` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | c13f7b1 |  |
| `user-profile-card` | contrast | component-defect | automated pass (candidate, awaiting Codex 03) | 6e47e09 |  |
| `variable-weight-wave-text` | css-valid | harness-defect | automated pass (candidate, awaiting Codex 03) | 714880a | @import counted as a dropped rule; engine fixed in 714880a |
| `vertical-tab-group` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | c13f7b1 |  |
| `vertical-timeline` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | 4bbf1e5 |  |
| `video-speed-control-bar` | no-h-overflow | component-defect | automated pass (candidate, awaiting Codex 03) | c13f7b1 |  |
| `wavy-section-divider-animated` | reduced-motion | component-defect | automated pass (candidate, awaiting Codex 03) | 6e47e09 |  |
| `welcome-screen` | contrast | component-defect | automated pass (candidate, awaiting Codex 03) | 6e47e09 |  |
| `zoom-bounce-entrance` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |
| `zoom-in-bounce-effect` | controls | shared-subsystem SYS-03 (motion controls) | open (controls) | — |  |

## Codex 03 independent findings merged (checkpoint 2)

Codex 03's independent acceptance of `bfb6ede` reported findings, some outside the 259 automated IDs. One row per unique ID; full reasoning and evidence are in `CHECKPOINT2_CODEX03_FINDINGS.md`.

| ID | Source | Relation to rows above | Class | Owner | Status |
|---|---|---|---|---|---|
| `user-menu-dropdown` | Codex 03 | new ID | component-defect (engine gap A: in-app frame width) | Claude 01 candidate; Codex 03 acceptance | repaired, checkpoint 2 |
| `magnetic-buttons` | Codex 03 | new ID | component-defect (engine gap A) | Claude 01 candidate; Codex 03 acceptance | repaired, checkpoint 2 |
| `circular-stat-rings` | Codex 03 | new ID | component-defect (engine gap A) | Claude 01 candidate; Codex 03 acceptance | repaired, checkpoint 2 |
| `newsletter-signup-strip` | Codex 03 | **duplicate** of the row above | component-defect | — | repaired c13f7b1; not in Codex 03's open list on bfb6ede |
| `center-glow-divider` | Codex 03 | **duplicate** of the row above | component-defect | — | repaired 0e1f100; not in Codex 03's open list on bfb6ede |
| `notification-settings-row` | Codex 03 | **duplicate** of the row above | component-defect | — | repaired 6e47e09; **independently confirmed resolved** |
| `inline-date-picker` | Codex 03 | same ID as the manual-review row (new check) | component-defect (keyboard, engine gap C) | Claude 01 candidate; Codex 03 acceptance | keyboard repaired, checkpoint 2; contrast stays manual review |
| `collapsible-print-preview` | Codex 03 | new ID | component-defect (print, engine gap D) | Claude 01 candidate; owner chose "print everything expanded" | repaired, checkpoint 2 |
| 10 previously invisible previews | Codex 03 | **duplicates** of C-blank rows above | component-defect | — | repaired 0e1f100; Codex 03 confirms 10/14 render at all six widths |
| `blurred-circle-accents` | Codex 03 | new ID | component-defect (root 0px wide, engine gap B) | Claude 01 candidate; Codex 03 acceptance | repaired, checkpoint 2 |
| `cinematic-overlay-hero` | Codex 03 | new ID | component-defect (engine gap B) | Claude 01 candidate; Codex 03 acceptance | repaired, checkpoint 2 |
| `embed-video-frame` | Codex 03 | new ID | component-defect (engine gap B) | Claude 01 candidate; Codex 03 acceptance | repaired, checkpoint 2 |
| `floating-orbs-animation` | Codex 03 | same ID as the SYS-03 row above | component-defect (engine gap B) + SYS-03 | preview: Claude 01; controls: **Codex 02** | preview repaired, checkpoint 2; controls open |
| `social-share-row` | Codex 03 | same ID as the contrast row above (new check) | component-defect (glyph-only names, engine gap E) | Claude 01 candidate; Codex 03 acceptance | repaired, checkpoint 2 |

Unique IDs in this ledger after the merge: 259 + 7 new (user-menu-dropdown, magnetic-buttons, circular-stat-rings, collapsible-print-preview, blurred-circle-accents, cinematic-overlay-hero, embed-video-frame) = **266**.

CSV/JSON: the 7 new IDs are rows with `stage = codex03-independent`; the notes on the 6 existing rows Codex 03 also reported are updated. (Running `stabilization-ledger.js` again regenerates only the 259 automated rows.)
