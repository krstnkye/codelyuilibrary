# Component maturity report — candidate dbb15f6

Automated static analysis. M3/M4 need recorded human review flags; no accessibility, usability or performance result is implied.

| Level | Components |
| --- | --- |
| M0 | 0 |
| M1 | 1254 |
| M2 | 932 |
| M3 | 0 |
| M4 | 0 |

Total: 2186 components in 57 categories. Duplicate-source groups: 0.

## Findings

| Finding | Components |
| --- | --- |
| no-customization-schema | 2186 |
| no-related | 2186 |
| style-unclassified | 1685 |
| no-selector | 937 |
| few-tags | 777 |
| unscoped-js | 553 |
| thin-description | 50 |
| focus-removed | 26 |
| fixed-width-no-responsive | 23 |
| external-url | 18 |
| inline-event-handler | 10 |
| field-without-label | 8 |
| motion-without-reduced-motion | 7 |
| button-without-name | 2 |

## Ten weakest categories (lowest average score)

| Category | Count | Avg score | M2 rate | With blocking finding |
| --- | --- | --- | --- | --- |
| search | 32 | 84 | 34% | 8 |
| timeline | 28 | 85 | 18% | 1 |
| dividers | 31 | 85 | 3% | 0 |
| maps | 29 | 86 | 34% | 1 |
| consent | 31 | 86 | 32% | 0 |
| stats | 40 | 86 | 23% | 1 |
| empty | 28 | 87 | 39% | 0 |
| chat | 29 | 87 | 34% | 2 |
| compare | 29 | 87 | 31% | 0 |
| video | 30 | 87 | 37% | 0 |

## Flagship candidates (highest automated score per category, needs human review)

| Category | Component | Score |
| --- | --- | --- |
| alerts | `banner-notification` Banner Notification | 100 |
| auth | `passkey-sign-in-prompt` Passkey Sign-In Prompt | 98 |
| avatars | `gradient-ring-avatar` Gradient Ring Avatar | 99 |
| backgrounds | `animated-gradient` Animated Gradient | 99 |
| badges | `animated-status-pills` Animated Status Pills | 99 |
| bento | `bento-hover-expand-grid` Bento Hover Expand Grid | 100 |
| blog | `blog-post-card-grid` Blog Post Card Grid | 100 |
| buttons | `animated-gradient-border-button` Animated Gradient Border Button | 100 |
| calendar | `weekly-schedule-view` Weekly Schedule View | 98 |
| cards | `animated-border-card` Animated Border Card | 99 |
| charts | `animated-css-bar-chart` Animated CSS Bar Chart | 100 |
| chat | `live-chat-widget-launcher` Live Chat Widget Launcher | 97 |
| community | `live-poll-card` Live Poll Card | 100 |
| compare | `product-spec-compare-cards` Product Spec Compare Cards | 100 |
| consent | `bottom-sheet-consent` Bottom Sheet Consent | 98 |
| countdown | `sale-countdown-timer` Sale Countdown Timer | 98 |
| cursor | `sparkle-trail-cursor` Sparkle Trail Cursor | 100 |
| dashboards | `usage-quota-meters` Usage Quota Meters | 100 |
| decor | `animated-gradient-ring` Animated Gradient Ring | 99 |
| dividers | `glowing-scan-line` Glowing Scan Line | 99 |
| ecommerce | `free-shipping-progress-bar` Free Shipping Progress Bar | 100 |
| empty | `empty-cart-state` Empty Cart State | 99 |
| entrance | `spotlight-fade-section` Spotlight Fade Section | 99 |
| errors | `404-glitch-page` 404 Glitch Page | 99 |
| faq | `glass-faq-cards` Glass FAQ Cards | 99 |
| features | `spotlight-feature-cards` Spotlight Feature Cards | 100 |
| footers | `giant-wordmark-footer` Giant Wordmark Footer | 99 |
| forms | `simple-color-swatch-picker` Simple Color Swatch Picker | 100 |
| glass | `glass-notification-popover` Glass Notification Popover | 100 |
| heroes | `grid-spotlight-hero` Grid Spotlight Hero | 100 |
| hover | `tilt-perspective-card` Tilt Perspective Card | 100 |
| images | `caption-slide-up-overlay` Caption Slide-Up Overlay | 96 |
| layouts | `magazine-editorial-layout` Magazine Editorial Layout | 99 |
| loading | `blur-up-image-loader` Blur-Up Image Loader | 100 |
| maps | `animated-map-pin-drop` Animated Map Pin Drop | 100 |
| media | `kanban-drag-and-drop-board` Kanban Drag-and-Drop Board | 98 |
| modals | `lightbox-image-modal` Lightbox Image Modal | 99 |
| navigation | `minimal-sidebar` Minimal Sidebar | 99 |
| onboarding | `onboarding-checklist-widget` Onboarding Checklist Widget | 99 |
| pagination | `slash-breadcrumb` Slash Breadcrumb | 99 |
| pricing | `three-tier-pricing-table` Three-Tier Pricing Table | 94 |
| print | `print-ready-invoice` Print-Ready Invoice | 98 |
| progress | `animated-progress-bar` Animated Progress Bar | 100 |
| rows | `logo-marquee-strip` Logo Marquee Strip | 99 |
| scroll | `scroll-velocity-skew` Scroll Velocity Skew | 100 |
| search | `tag-token-search-input` Tag Token Search Input | 98 |
| social | `share-button-row` Share Button Row | 98 |
| stats | `mini-progress-stat-tiles` Mini Progress Stat Tiles | 100 |
| tables | `bulk-select-table` Bulk Select Table | 95 |
| tabs | `rounded-segment-tabs` Rounded Segment Tabs | 98 |
| team | `team-grid-with-hover-socials` Team Grid with Hover Socials | 100 |
| testimonials | `infinite-testimonial-marquee` Infinite Testimonial Marquee | 99 |
| text | `marker-highlight` Marker Highlight | 99 |
| timeline | `animated-journey-timeline` Animated Journey Timeline | 100 |
| toggles | `day-night-scene-switch` Day Night Scene Switch | 99 |
| tooltips | `tooltip-on-hover` Tooltip on Hover | 98 |
| video | `chapter-jump-player` Chapter Jump Player | 100 |
