# Phase 11.1 repair commit manifest

Branch `claude/phase11.1-gallery-engine`, from ba0fc13592f4e7c0d96832685a21f7c29de2aeb5 (the stabilization checkpoint, unchanged). Not merged into main.

| # | SHA | Kind | Files | IDs |
|---|---|---|---|---|
| 1 | 9a597624436cf1a57e68054a71b2df6fde2e89bb | probes (test tooling) | tools/quality/probes/gallery-card.js, contexts.js, expanded-preview.js; tools/quality/phase11.1/compare-contexts.js | none |
| 2 | 313971eeb16e25e3e2bff463eafe630c83a69628 | component repairs | 33 recipe files: recipes-2, 6, 8, 9, 12, 15, 16, 17, 18, 19, 21, 23, 26, 28, 29, 30, 32, 33, 36, 37, 38, 40, 41, 42, 43, 44, 46, 47, 48, 49, 51, 52, 53; tools/quality/phase11.1/apply-narrow-tier.js, narrow-tier-fixes.json | 66 IDs (below) |
| 3 | c6fe5288b31aa96ded53d996ec4a33417dde8589 | generated data | data/knowledge-index.json, data/knowledge-sync-report.json (regenerated; `npm run check` requires it) | none |
| 4 | 08540c825c967379165641f25b2c0fc09718f78e | quality engine | tools/quality/lib/page-probe.js, tools/quality/engine.js, tests/quality-contrast.test.js, tests/fixtures/quality/contrast-fixtures.js | engine only; no component changed |
| 5 | (docs commit, see tag) | docs + evidence | docs/quality/phase11.1/*, tools/quality/phase11.1/build-ledger.js | none |

## IDs repaired in 313971e (66)
animated-stat-counter-row, arrow-breadcrumb, bento-integrations-grid, blog-post-card-grid, chat-compose-bar-with-clip, chat-input-with-attachments, checkbox-card-select, coming-soon-launch-page, command-palette-input, comment-input-with-avatar, comparison-table, cookie-banner, countdown-timer, coupon-code-field, dark-tooltip-above, dashboard-header-bar, delivery-range-picker, display-heading, distance-radius-indicator, email-subscribe-footer, faq-category-tabs, file-type-icon-grid, filterable-testimonial-grid, filtered-tag-search-input, flip-card-countdown, flip-style-digits, focus-dim-siblings, glass-navigation-bar, glass-sign-in-panel, glass-stat-counter, glass-stat-tiles-row, gradient-pill-button-group, gradient-text-heading, horizontal-step-progress, hover-card-preview, image-lightbox, integrations-orbit, lightbox-thumbnail-row, maintenance-mode-page, mini-audio-player-bar, minimal-hero, new-year-countdown-grid, numbered-pagination-with-ellipsis, orbiting-planets, pill-radio-selector, pill-tabs, review-platform-ratings-strip, rich-profile-hover-card, rounded-segment-tabs, share-count-button-row, shop-by-category-tiles, sliding-underline-nav, sprint-roadmap-timeline, staff-portrait-grid, start-end-date-selector, stepped-wizard-navigation, sticky-blur-navbar, striped-data-table, team-grid-with-roles, three-tier-pricing, two-column-content, typeahead-search-with-suggestions, underline-animated-tabs, underline-tabs, verification-code-boxes, verification-code-input

How: each repair is a narrow-frame tier, `@media (max-width:319px){…}` (hover-card-preview: 479px), appended to the recipe's own `css`. 320px and above is unchanged, and so is the full-size appearance. Rules whose selector equals the recipe's main selector are written as `:where(body) <sel>`, so `core/customize.js` does not pick them up as customization controls: the schema is unchanged for all 77. Reapply or verify with `node tools/quality/phase11.1/apply-narrow-tier.js --check`.

Not changed: `core/customize.js`, `core/sandbox.js`, `app.js`, `platform/*`, `rid()`, SYS-03 motion, any component ID, the 24 v5 IDs, the Codex 03-accepted IDs (magnetic-buttons, circular-stat-rings, inline-date-picker, social-share-row, collapsible-print-preview), user-menu-dropdown.

## Final responsive repair
| SHA | Files | IDs |
|---|---|---|
| ca57e5c / aadcac1 / feb4e50 | cherry-picks of df4bf6e / 5e8cdb2 / 04619cf: recipes-38.js, print probes, checkpoint 2 print evidence | collapsible-print-preview |
| 39b2a9b | recipes-7/11/12/14/19/41/52.js, narrow-tier-fixes.json, knowledge index, probes frame-sweep.js + resize-timing.js | leaderboard-table, threaded-comment-section, agenda-list-view, rich-profile-hover-card, certificate-of-completion, underline-tab-nav, social-post-card, emoji-feedback-form, user-menu-dropdown |
