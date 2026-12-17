# Automated coverage of all 2,186 components (Claude 01, 2026-12-16)

**Automated engine evidence only. This is not independent acceptance and must not be added to Codex 03's ledger** (frozen at 1,349 attempted and 837 untouched). Overlap with Codex 03's attempted IDs is **unknown**, because the canonical per-ID ledger is not available locally.

Engine: `tools/quality/engine.js` on `claude/phase11-integration-quality` (6ca4104 / ea94d1a), 4 workers, registry order. Every stage's `component-quality-report-v1.json` validates against the shared schema with 0 schema and 0 semantic errors.

| Stage | Components | Pass | Fail |
|---|---|---|---|
| 0–250 | 250 | 219 | 31 |
| 250–500 | 250 | 221 | 29 |
| 500–1,000 | 500 | 457 | 43 |
| 1,000–1,500 | 500 | 444 | 56 |
| 1,500–2,186 | 686 | 586 | 100 |
| **Total** | **2186** | **1927** | **259** |

## Failures by check (one component can fail several)

| Check | Components | Main cause |
|---|---|---|
| no-h-overflow | 99 | Fixed widths at 320/360/390 (78 at 320). 28 overflow only in the standalone export (SYS-01: recipes rely on the preview's box-sizing reset) |
| controls | 87 | 83 "Animation delay" and 1 "Animation speed" controls do nothing, because these recipes have no `s` selector (SYS-03, core/customize.js, Codex 02). 3 are the rid() leading-dash IDs |
| contrast | 49 | Text below 4.5:1 (some need manual review: decorative or placeholder text) |
| nonzero-size | 21 | Root renders 0 wide or 0 high in the preview (dividers, skeletons; same pattern as center-fade-gradient-rule). 3 are rid() IDs |
| accessible-names | 14 | Form controls or buttons without an accessible name |
| reduced-motion | 9 | Animation keeps running under prefers-reduced-motion |
| css-valid | 6 | Invalid CSS declarations |
| standalone-export | 4 | print-page-header renders nothing in the export; 3 rid() IDs |
| id-unique | 3 | rid() keeps a leading dash: -as-featured-in-strip, -sound-on-vsl-banner, -or-text-divider (Codex 02) |
| preview-render | 3 | rid() IDs |
| js-runtime | 3 | rid() IDs |
| clipboard | 3 | rid() IDs |
| zip-parity | 3 | rid() IDs |

## Component IDs per failing check

**no-h-overflow** (99): 3d-coverflow-carousel, activity-feed-panel, agenda-list-view, api-keys-manager, as-featured-in-strip, big-text-ticker, boxed-countdown-to-date, business-card-layout, capsule-tab-group, card-carousel, cart-line-item-with-saved-for-later, centered-logo-navbar, click-popover, color-swatch, coming-soon-placeholder, cta-banner, cta-with-stats, date-range-picker-row, date-range-selector, definition-tooltip, device-frame-video, dual-panel-hero, email-subscription-footer, empty-inbox-state, event-countdown-card, fading-quote-carousel, first-project-empty-state, flip-digit-countdown, floating-dock-navbar, four-column-footer-with-newsletter, four-direction-tooltips, frosted-glass-plan-card, glass-icon-dock, glass-login-panel, glass-navigation-pill, glass-pricing-card, glassmorphism-card, gradient-headline-hero, inline-alert-notification, interactive-step-wizard, logo-and-newsletter-footer, logo-cloud-grid, logo-wall-social-proof, magic-link-login, mega-menu, metric-cards-row, metric-dashboard-row, minimal-centered-hero, minimal-text-hero, morphing-blob-duo, multi-step-form, neumorphic-card, new-year-countdown, new-year-countdown-hero, newsletter-footer, newsletter-opt-in-bar, newsletter-signup-footer, newsletter-signup-inline, newsletter-signup-strip, no-search-results-state, offline-error-state, or-text-divider, organizational-chart-row, payment-method-selector, phone-verification-with-sms-code, pricing-slider-calculator, printable-certificate, printable-invoice, process-arrow-steps, progress-goal-tracker, quick-product-preview, rating-summary-bars, searchable-dropdown, share-sheet-modal, show-differences-only-toggle, sign-in-card, sign-up-with-password-strength, single-offer-price-card, sitemap-footer-layout, six-digit-verification-entry, slide-in-from-sides, sliding-underline-nav, sortable-table-header, sound-on-vsl-banner, stats-counter, tab-bar, tab-navigation-with-badge, team-grid-gallery, team-invite-card, testimonial-card-with-stars, three-column-equal-grid, three-column-feature-cards, triple-feature-showcase, two-factor-code-input, underline-tab-nav, unread-message-indicator, vertical-tab-group, vertical-timeline, video-speed-control-bar

**controls** (87): animated-border-glow-card, animated-border-pulse, animated-counter-display, animated-counter-number, animated-dots-background, animated-gradient-line, animated-pulse-dot-badge, animated-submit-button, as-featured-in-strip, async-submit-button, aurora-borealis-background, aurora-gradient-bands, bottom-loader-scroll, bouncing-dot-spinner, brand-accent-spinner, card-content-skeleton, card-shimmer-skeleton, chat-composing-dots, chat-typing-dots-indicator, circular-spinner-with-label, content-fade-transition, content-skeleton-loader, cursor-sparkle-trail, deal-countdown-strip, endless-scroll-loader, fade-in-up-section, fade-up-stagger-group, floating-orbs-animation, floating-particle-dots, ghost-content-card, gradient-border-feature-card, gradient-border-info-card, gradient-mesh-hero-section, gradient-text-heading, gradient-wave-background, guided-feature-callout, infinite-scroll-content, integrations-orbit, lazy-image-placeholder, left-entrance-panel, left-entry-slide, like-heart-animation, mesh-gradient-blob, online-now-counter, online-users-pulse, or-text-divider, placeholder-card-shell, processing-state-button, progress-bar-indeterminate, progress-bar-loader, pulse-dot-loader, pulsing-dot-loader, pulsing-fresh-badge, pulsing-glow-orb, rainbow-rim-card, realtime-user-pulse, ripple-effect-button, rotate-in-card, rotating-words-headline, scale-bounce-entrance, scale-fade-in-card, sequential-fade-in-grid, shimmer-loading-button, shimmer-placeholder-card, skeleton-text-block, skeleton-text-lines, slide-in-from-left, slide-up-reveal-card, sound-on-vsl-banner, spinner-ring-loader, stacked-alert-toasts, stagger-fade-grid, stagger-fade-in-cards, submit-processing-button, success-toast-notification, table-row-skeleton, three-dot-loader, ticket-availability-timer, trail-sparkle-effect, typewriter-heading, typewriter-heading-effect, typewriter-label-text, typewriter-text-effect, typing-animation-headline, typing-indicator-dots, zoom-bounce-entrance, zoom-in-bounce-effect

**contrast** (49): activity-feed-stream, app-download-footer, appointment-time-slot-picker, as-featured-in-strip, blog-list, blog-list-row, cart-item, centered-simple-footer, changelog-entry, chat-bubble, chat-bubble-with-timestamp, click-to-open-modal, cursor-pagination, danger-zone, date-range-picker, file-type-icon-set, flip-card-countdown, gradient-pill-button-group, gradient-text-scroll-fill, horizontal-timeline, infinite-scroll-trigger, inline-date-picker, live-chat-widget-launcher, logo-marquee, logo-strip-with-caption, milestone-progress-track, minimal-centered-footer, minimal-footer, mobile-bottom-sheet, month-event-calendar, no-results-found, not-found-404-page, numbered-step-card, or-text-divider, pill-segmented-tabs, product-rating-stars-display, progress-steps-bar, rising-placeholder-field, server-error-500-page, single-offer-price-card, size-and-colour-picker, social-share-row, sound-on-vsl-banner, switch-with-label, text-divider, three-way-theme-switch, two-step-opt-in-popup, user-profile-card, welcome-screen

**nonzero-size** (21): animated-gradient-line, as-featured-in-strip, center-fade-gradient-rule, center-glow-divider, content-placeholder-skeleton, content-skeleton-loader, dot-grid-pattern-background, faded-edge-divider, gradient-divider, gradient-fade-divider, gradient-line-divider, or-text-divider, print-page-header, progress-bar-indeterminate, progress-bar-loader, sawtooth-section-break, skeleton-text-block, skeleton-text-lines, soft-edge-separator, sound-on-vsl-banner, text-skeleton

**accessible-names** (14): annual-billing-toggle, as-featured-in-strip, cookie-preference-dialog, cookie-preference-panel, labeled-switch-with-description, notification-preference-row, notification-settings-row, or-text-divider, privacy-dashboard-controls, product-image-gallery, searchable-dropdown, settings-toggle-row, sound-on-vsl-banner, state-label-toggle

**reduced-motion** (9): as-featured-in-strip, aurora-hero, dna-helix-loader, infinite-scroll-loader, or-text-divider, orbit-dots-loader, sound-on-vsl-banner, square-grid-pulse-loader, wavy-section-divider-animated

**css-valid** (6): as-featured-in-strip, or-text-divider, price-range-filter, sound-on-vsl-banner, styled-range-slider, variable-weight-wave-text

**standalone-export** (4): as-featured-in-strip, or-text-divider, print-page-header, sound-on-vsl-banner

**id-unique** (3): as-featured-in-strip, or-text-divider, sound-on-vsl-banner

**preview-render** (3): as-featured-in-strip, or-text-divider, sound-on-vsl-banner

**js-runtime** (3): as-featured-in-strip, or-text-divider, sound-on-vsl-banner

**clipboard** (3): as-featured-in-strip, or-text-divider, sound-on-vsl-banner

**zip-parity** (3): as-featured-in-strip, or-text-divider, sound-on-vsl-banner

## Reproduce
`node tools/quality/engine.js --ids <id> --workers 1 --out work/quality/repro` (records include the fingerprint, git revision, per-viewport measurements and screenshots). Per-stage evidence: `work/quality/coverage/<stage>/`.
