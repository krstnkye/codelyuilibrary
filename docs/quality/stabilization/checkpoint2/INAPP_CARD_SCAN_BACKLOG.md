# In-app gallery card scan — all 2,186 components (engine gap A, backlog)

Read-only scan by Claude 01, 2026-12-17, with `tools/quality/probes/inapp-frames.js . <out> --appw 320,1440`. It ran on the **regression checkpoint state (bfb6ede/ede9221 recipes), before checkpoint 2**. Each component was rendered exactly as the app does (`CX.API.buildPreview`) in the real gallery-card frame: 278×189 at a 320px app width, 302×189 at 1440.

The quality engine renders at the full viewport width, so it never sees these. This is **not** fixed in checkpoint 2, apart from the 2 IDs Codex 03 reported (magnetic-buttons, circular-stat-rings). It is proposed as the next responsive workstream, and some items need a product decision: should a 278px thumbnail of a wide data table scroll, scale or wrap?

- Horizontal overflow > 1px in the 278px card: **77** (at 1440 in the 302px card: 23)
- Nothing painted inside the 278×189 card: **16** (heuristic: no painted box, text, image or SVG intersects the frame. Popups that open on a timer, print-only and lazy images may be correct by design, so each needs a look)

## Overflow in the 278px card (px)

| ID | px | first offender |
|---|---|---|
| `rotating-words-headline` | 1858 | .cl-rotwords→339 |
| `hover-card-preview` | 95 | .cl-hcard-b→373 |
| `animated-counter-number` | 67 | .cl-countup→345 |
| `bento-integrations-grid` | 41 | .cl9-integ-copy→319 |
| `shop-by-category-tiles` | 40 | LI→318 |
| `coupon-code-field` | 36 | BUTTON→314 |
| `countdown-timer` | 34 | .unit→312 |
| `sliding-underline-nav` | 26 | A→304 |
| `faq-category-tabs` | 26 | .tl→304 |
| `underline-tabs` | 25 | BUTTON→303 |
| `blog-post-card-grid` | 22 | ARTICLE→300 |
| `new-year-countdown-grid` | 22 | .cl-nycountdown→300 |
| `image-lightbox` | 21 | .cl-lightbox→299 |
| `maintenance-mode-page` | 20 | H1→296 |
| `sticky-blur-navbar` | 19 | DIV→297 |
| `magnetic-buttons` | 19 | .cl-mag-w→297 |
| `rich-profile-hover-card` | 19 | .card→297 |
| `mini-audio-player-bar` | 19 | SPAN→297 |
| `comment-input-with-avatar` | 19 | .cl-commentinput→297 |
| `focus-dim-siblings` | 18 | .cl-hdim→296 |
| `minimal-hero` | 18 | .cl-hero-minimal→296 |
| `glass-stat-tiles-row` | 18 | .cl-glasstiles→296 |
| `comparison-table` | 17 | .cl-compare-table→295 |
| `rounded-segment-tabs` | 17 | .cl-segtabs→295 |
| `lightbox-thumbnail-row` | 17 | .cl-lbthumbs→295 |
| `chat-compose-bar-with-clip` | 16 | .cl-chatinput→294 |
| `cookie-banner` | 15 | .cl-banner-cookie→293 |
| `review-platform-ratings-strip` | 14 | DIV→292 |
| `arrow-breadcrumb` | 14 | .cl-bread-arrow→292 |
| `certificate-of-completion` | 14 |  |
| `integrations-orbit` | 13 | .ring→283 |
| `emoji-feedback-form` | 13 | FIELDSET→291 |
| `distance-radius-indicator` | 13 | .cl-radius→291 |
| `verification-code-boxes` | 13 | .cl-2fa→291 |
| `verification-code-input` | 13 | .cl-vercode→291 |
| `checkbox-card-select` | 13 | .cl-cardcheck-row→291 |
| `coming-soon-launch-page` | 12 | H1→290 |
| `filtered-tag-search-input` | 12 | .cl-tagsearch→290 |
| `two-column-content` | 12 | .cl-2collayout→290 |
| `striped-data-table` | 11 | .cl-strtbl→289 |
| `delivery-range-picker` | 11 | .cl-radius→289 |
| `threaded-comment-section` | 10 | BUTTON→288 |
| `horizontal-step-progress` | 10 | .cl-hstep→288 |
| `leaderboard-table` | 7 | TABLE→285 |
| `social-post-card` | 7 | .bm→285 |
| `numbered-pagination-with-ellipsis` | 7 | .cl-pgnums→285 |
| `file-type-icon-grid` | 7 | .cl-filegrid→285 |
| `command-palette-input` | 7 | .cl-cmdpal→285 |
| `start-end-date-selector` | 7 | .cl-daterange→285 |
| `orbiting-planets` | 6 | I→282 |
| `pill-tabs` | 6 | .cl-tabs-pill→284 |
| `dashboard-header-bar` | 6 | .cl-dashbar→284 |
| `typeahead-search-with-suggestions` | 6 | .cl-srch→284 |
| `underline-animated-tabs` | 6 | .cl-ultabs→284 |
| `circular-stat-rings` | 5 | .cl-rings→283 |
| `three-tier-pricing` | 5 | .cl-pricing-3→283 |
| `glass-navigation-bar` | 5 | .cl-glassnav→283 |
| `gradient-text-heading` | 5 | .cl-gradtext→283 |
| `share-count-button-row` | 5 | .cl-sharecnt→283 |
| `animated-stat-counter-row` | 5 | .cl-statrow→283 |
| `staff-portrait-grid` | 5 | .cl-teamgrid→283 |
| `team-grid-with-roles` | 5 | .cl-teamgrid→283 |
| `pill-radio-selector` | 4 | .cl-pills→282 |
| `agenda-list-view` | 4 | LI→282 |
| `stepped-wizard-navigation` | 4 | .cl-wizard→282 |
| `email-subscribe-footer` | 4 | .cl-newsfooter→282 |
| `flip-style-digits` | 3 | .cl-flipcd→281 |
| `glass-stat-counter` | 3 | .cl-glassstat→281 |
| `sprint-roadmap-timeline` | 3 | .cl-sprinttl→281 |
| `filterable-testimonial-grid` | 2 | FIGURE→280 |
| `gradient-pill-button-group` | 2 | .cli-pgroup→280 |
| `display-heading` | 2 | .cl-display→280 |
| `glass-sign-in-panel` | 2 | .cl-glass-signin→280 |
| `chat-input-with-attachments` | 2 | .cl-chatin→280 |
| `flip-card-countdown` | 2 | .cl-flipcd→280 |
| `dark-tooltip-above` | 2 | .cl-ttip-box→280 |
| `underline-tab-nav` | 2 | .cl-ultab→280 |

## Nothing painted in the card

`slide-in-corner-box`, `recent-activity-popup`, `recent-sale-popup`, `outline-fill-on-hover-text`, `dna-helix-loader`, `flip-in-card-row`, `table-skeleton`, `image-grid-skeleton`, `print-page-header`, `rounded-image-grid`, `image-gallery-masonry`, `back-to-top-float-button`, `image-grid-gallery`, `dot-row-divider`, `table-row-skeleton`, `segmented-step-tracker`
