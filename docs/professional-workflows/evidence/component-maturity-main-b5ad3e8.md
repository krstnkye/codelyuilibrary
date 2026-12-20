# Component maturity report — main b5ad3e8

Automated static analysis. M3/M4 need recorded human review flags; no accessibility, usability or performance result is implied.

| Level | Components |
| --- | --- |
| M0 | 0 |
| M1 | 187 |
| M2 | 622 |
| M3 | 0 |
| M4 | 0 |

Total: 809 components in 57 categories. Duplicate-source groups: 0.

## Findings

| Finding | Components |
| --- | --- |
| no-customization-schema | 809 |
| no-related | 809 |
| style-unclassified | 532 |
| unscoped-js | 405 |
| few-tags | 103 |
| motion-without-reduced-motion | 76 |
| fixed-width-no-responsive | 21 |
| external-url | 14 |
| field-without-label | 8 |
| inline-event-handler | 7 |
| focus-removed | 3 |
| thin-description | 2 |
| button-without-name | 2 |

## Ten weakest categories (lowest average score)

| Category | Count | Avg score | M2 rate | With blocking finding |
| --- | --- | --- | --- | --- |
| video | 8 | 80 | 38% | 3 |
| forms | 17 | 84 | 71% | 5 |
| timeline | 11 | 85 | 27% | 1 |
| modals | 19 | 85 | 68% | 6 |
| dividers | 8 | 86 | 0% | 1 |
| search | 11 | 86 | 91% | 1 |
| decor | 11 | 86 | 55% | 5 |
| loading | 25 | 86 | 52% | 12 |
| text | 30 | 86 | 50% | 10 |
| stats | 12 | 87 | 50% | 2 |

## Flagship candidates (highest automated score per category, needs human review)

| Category | Component | Score |
| --- | --- | --- |
| alerts | `undo-toast` Undo Toast | 98 |
| auth | `passkey-sign-in-prompt` Passkey Sign-In Prompt | 98 |
| avatars | `gradient-ring-avatar` Gradient Ring Avatar | 99 |
| backgrounds | `animated-mesh-gradient` Animated Mesh Gradient | 99 |
| badges | `animated-status-pills` Animated Status Pills | 99 |
| bento | `bento-hover-expand-grid` Bento Hover Expand Grid | 100 |
| blog | `blog-post-card-grid` Blog Post Card Grid | 100 |
| buttons | `attention-shake-button` Attention Shake Button | 99 |
| calendar | `weekly-schedule-view` Weekly Schedule View | 98 |
| cards | `spotlight-hover-card` Spotlight Hover Card | 98 |
| charts | `animated-css-bar-chart` Animated CSS Bar Chart | 100 |
| chat | `live-chat-widget-launcher` Live Chat Widget Launcher | 97 |
| community | `live-poll-card` Live Poll Card | 100 |
| compare | `product-spec-compare-cards` Product Spec Compare Cards | 100 |
| consent | `cookie-preferences-center` Cookie Preferences Center | 92 |
| countdown | `boxed-countdown-to-date` Boxed Countdown to Date | 94 |
| cursor | `spotlight-reveal-cursor` Spotlight Reveal Cursor | 100 |
| dashboards | `usage-quota-meters` Usage Quota Meters | 100 |
| decor | `isometric-cube-stack` Isometric Cube Stack | 99 |
| ecommerce | `free-shipping-progress-bar` Free Shipping Progress Bar | 100 |
| empty | `empty-cart-state` Empty Cart State | 99 |
| entrance | `spotlight-fade-section` Spotlight Fade Section | 99 |
| errors | `404-glitch-page` 404 Glitch Page | 99 |
| faq | `glass-faq-cards` Glass FAQ Cards | 99 |
| features | `spotlight-feature-cards` Spotlight Feature Cards | 100 |
| footers | `giant-wordmark-footer` Giant Wordmark Footer | 99 |
| forms | `pill-radio-selector` Pill Radio Selector | 96 |
| glass | `glass-navbar` Glass Navbar | 99 |
| heroes | `grid-spotlight-hero` Grid Spotlight Hero | 100 |
| hover | `glare-sweep-card` Glare Sweep Card | 99 |
| images | `caption-slide-up-overlay` Caption Slide-Up Overlay | 96 |
| layouts | `magazine-editorial-layout` Magazine Editorial Layout | 99 |
| loading | `blur-up-image-loader` Blur-Up Image Loader | 100 |
| maps | `animated-map-pin-drop` Animated Map Pin Drop | 100 |
| media | `kanban-drag-and-drop-board` Kanban Drag-and-Drop Board | 98 |
| modals | `onboarding-steps-modal` Onboarding Steps Modal | 97 |
| navigation | `scroll-progress-navbar` Scroll Progress Navbar | 98 |
| onboarding | `onboarding-checklist-widget` Onboarding Checklist Widget | 99 |
| pagination | `numbered-pagination` Numbered Pagination | 95 |
| pricing | `three-tier-pricing-table` Three-Tier Pricing Table | 94 |
| print | `printable-certificate` Printable Certificate | 97 |
| progress | `gradient-goal-thermometer` Gradient Goal Thermometer | 100 |
| rows | `faq-accordion` FAQ Accordion | 96 |
| scroll | `scroll-velocity-skew` Scroll Velocity Skew | 100 |
| search | `tag-token-search-input` Tag Token Search Input | 98 |
| social | `as-featured-in-strip` "As Featured In" Strip | 91 |
| stats | `mini-progress-stat-tiles` Mini Progress Stat Tiles | 100 |
| tables | `bulk-select-table` Bulk Select Table | 95 |
| tabs | `card-carousel-multi-item` Card Carousel Multi-Item | 97 |
| team | `team-grid-with-hover-socials` Team Grid with Hover Socials | 100 |
| testimonials | `infinite-testimonial-marquee` Infinite Testimonial Marquee | 99 |
| text | `letter-spacing-breathe-text` Letter Spacing Breathe Text | 99 |
| timeline | `animated-journey-timeline` Animated Journey Timeline | 100 |
| toggles | `day-night-scene-switch` Day Night Scene Switch | 99 |
| tooltips | `rich-profile-hover-card` Rich Profile Hover Card | 96 |
| video | `video-thumbnail-overlay` Video Thumbnail Overlay | 91 |
