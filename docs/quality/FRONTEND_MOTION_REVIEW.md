# Motion review — URC-02

The inventory below is the original baseline. The [follow-up](FRONTEND_SCOPE_FOLLOWUP.md)
retested the three status indicators and four interaction transitions.
The current gate reports 107 motion flags and three Knowledge ID warnings.

The 113 registry warnings are 110 motion-review flags and three duplicate
Knowledge IDs. The 30-day beta has a different inventory of warnings.
The sampling procedure used the shared sandbox at 390px, with external
requests blocked. Each recipe was observed under normal and reduced media
preferences after load and two animation frames. All 110 had visible
content. Seven had running animations or transitions longer than 100 ms
in reduced mode. Four had a source-level preference marker, including
one of those seven. Grouping below is based on observations, not a full
accessibility verdict. No automatic metadata correction was applied.

The trigger list excludes inactive interaction states, pseudo-elements,
JS-only motion and effects that finish before sampling. Prioritize the
three status transitions. Confirm keyboard operation and preserve essential
feedback before changing anything. No performance failure was established
by this snapshot. No recipe has been certified resolved.

## 3 — Missing reduced-motion handling for measured width or ring transitions. Prioritize UX review of animated status values.

`stock-spots-remaining-bar`, `skill-bars-on-scroll`, `circular-stat-rings`

## 12 — JavaScript timing or observer identified. Review motion and performance on interaction or scroll.

`circular-percentage`, `testimonial-slider`, `top-loading-bar`, `removable-filter-chips`, `file-upload-progress-list`, `custom-video-player-controls`, `waveform-audio-player`, `copy-to-clipboard-button`, `download-progress-button`, `image-reveal-link-list`, `blend-mode-cursor`, `sticky-image-scrolling-steps`

## 88 — No active animation at sampling and no identified component fallback. Interaction and hover behavior require review.

`multi-step-form`, `as-featured-in-strip`, `video-thumbnail-overlay`, `video-chapter-list`, `social-icon-row`, `footer-with-back-to-top`, `selectable-choice-chips`, `avatar-stack-with-counter`, `profile-card`, `user-menu-dropdown`, `magnetic-buttons`, `cursor-label-bubble`, `tilt-on-mouse-card`, `dark-light-mode-toggle`, `ios-style-switch`, `labeled-on-off-switch`, `animated-checkbox`, `radio-button-cards`, `odometer-rolling-digits`, `sign-in-card`, `vertical-icon-rail`, `smart-ellipsis-pagination`, `expandable-row-table`, `size-and-colour-picker`, `shipping-method-selector`, `emoji-reaction-bar`, `image-upload-with-previews`, `avatar-upload-with-zoom`, `file-manager-grid-and-list`, `sortable-drag-and-drop-list`, `kanban-drag-and-drop-board`, `message-hover-reactions`, `store-locator-with-map-pins`, `colour-swatch-product-preview`, `frequently-bought-together`, `variant-selector-with-stock-levels`, `task-checklist-widget`, `dashboard-welcome-banner`, `social-login-buttons`, `onboarding-checklist-widget`, `interest-picker-chips`, `workspace-setup-wizard`, `404-with-search-and-popular-links`, `cookie-preferences-center`, `granular-marketing-consent-checkboxes`, `sticky-share-sidebar`, `related-posts-row`, `social-post-style-testimonials`, `careers-job-listings`, `faq-category-tabs`, `show-differences-only-toggle`, `product-spec-compare-cards`, `stacked-shadow-button`, `directional-hover-fill-card`, `underline-grow-list-links`, `pixelate-reveal-image`, `crosshair-coordinates-cursor`, `inline-sentence-form`, `emoji-feedback-form`, `character-counter-textarea`, `segmented-budget-picker`, `lock-unlock-toggle`, `mute-speaker-toggle`, `plan-feature-toggle-cards`, `rocker-switch`, `split-navbar-centered-logo`, `progress-bar-pagination`, `keyboard-shortcut-tooltip`, `rich-profile-hover-card`, `network-status-toast`, `avatar-group-with-tooltip-names`, `battery-level-meter`, `feature-accordion-with-image-swap`, `integration-logos-grid-with-search`, `photo-bento-gallery`, `faq-with-expand-all`, `logo-strip-with-caption`, `video-feature-row`, `hiring-banner-card`, `newsletter-archive-list`, `plan-comparison-slider-cards`, `product-card-with-hover-second-image`, `ai-chat-suggested-prompts`, `support-chat-rating-prompt`, `upvote-feature-request-list`, `profile-completion-card`, `goal-picker-onboarding-step`, `text-label-follow-cursor`

## 4 — Short state feedback transitions. Inspect the four instances individually. The FAQ already has a fallback but still animates its navigation highlighting.

`scrollspy-table-of-contents`, `delivery-radius-selector`, `faq-with-sidebar-navigation`, `table-of-contents-progress-nav`

## 3 — Fallback present and no active motion at sampling. Metadata review pending.

`long-form-article-layout`, `gradient-text-scroll-fill`, `magnetic-grid-cursor`
