# Codex 02 — shared motion controls: consolidated reproduction report

Prepared by Claude 01 (acting lead), Phase 11 stabilization, 2026-12-17.
Branch `claude/phase11-stabilization`. **`core/customize.js` was NOT modified** — it is Codex 02's file. This report hands the defect over with evidence and an acceptance test; the fix is Codex 02's.

## Scope

The 2,186-component coverage run had **84 non-rid `controls` failures** (78 controls-only + 6 controls + nonzero-size). The 3 rid failures ("not found in CX.reg") are a separate `app.js rid()` issue, also Codex 02's, and are not in this table.

Failing controls by kind (code-diff check from the coverage run):

| Control | Failing IDs |
|---|---|
| Animation delay (`anim-delay`) | 83 |
| Pause animation (`anim-play`) | 83 |
| Animation speed (`anim-speed`) | 1 (`integrations-orbit`) |

## Behavioural measurement (not slider values)

`tools/quality/motion-acceptance.js` renders each component with the control applied through the real `core/customize.js apply()` and compares `document.getAnimations()` against the untouched render. It passes only when the running animations actually change:

- delay 1.5 s → every running animation's effective `delay` grows by 1500 ms;
- pause → every running animation's `playState` is `paused`;
- speed 2× → every running animation's duration doubles.

Baseline on this branch (`docs/quality/stabilization/motion-acceptance-baseline.json`):

| Check | Fail | Notes |
|---|---|---|
| Delay has no effect | 84 / 84 | |
| Pause has no effect | 84 / 84 | |
| Speed has no effect | 14 / 84 | wider than the code-diff check found (1) |
| Positive control `pulse-button` | passes all three | proves the tool measures real effect |

## Root causes (in `core/customize.js`, current tip)

1. **Line 93 — overrides only emitted when the recipe has a selector.** `if (over.length && selector)` — 83 of 84 recipes have no `s` (root selector) field, so the delay and pause rules are built at lines 85–86 and then silently dropped. The slider moves; the CSS does not change. (67 plain, 10 also JS-timed, 4 also pseudo-element, 2 both.)
2. **Line 85 — delay override does not reach pseudo-elements.** `selector, selector *` omits `::before` / `::after` (the pause rule at line 86 includes them). 6 recipes animate pseudo-elements, so even with a selector they would stay undelayed.
3. **Line 83 / `scaleTimes` (line 60) — speed only rescales literal time units.** `integrations-orbit` uses `animation: clh-spin var(--t)`; nothing literal to scale. 13 more recipes drive timing from JS (`setTimeout`/`setInterval`/rAF) so CSS scaling alone does not change the visible speed — those need a decision (scale JS timers, or not offer the speed control for them — that's a product call, not a test-pass trick).
4. **JS-timed recipes (12)** — delay/pause CSS cannot stop JavaScript-driven motion; the fix needs either a runtime hook or an honest per-recipe control set.

Suggested direction (Codex 02 decides): derive a fallback root selector when `s` is missing (e.g. the first class on the root element of `h`), add `::before, ::after` to the delay rule, and have `scaleTimes` also scale custom-property time values that feed `animation`.

## Reproduce

```bash
# code-diff check (what the coverage run used)
node tools/quality/engine.js --ids <id> --workers 1 --out work/quality/repro
# behavioural acceptance (what the fix must pass)
node tools/quality/motion-acceptance.js --ids <id>
# all 84
node tools/quality/motion-acceptance.js --ids $(node -e "console.log(require('./docs/quality/stabilization/motion-controls-analysis.json').map(r=>r.id).join(','))")
```

## Acceptance test for the eventual fix

For every ID below: `motion-acceptance.js` must report delay, pause and (where offered) speed as `changes`, and `engine.js` `controls` must pass — **without** removing the control from the recipe, without changing the slider ranges, and with `pulse-button` still passing. Codex 03 then accepts independently.

## Per-ID table (84)

| # | Component ID | File | s selector | Code-diff check (coverage) | Animated rule(s) | Also | Delay 1.5s measured | Pause measured | Speed 2x measured |
|---|---|---|---|---|---|---|---|---|---|
| 1 | `animated-border-glow-card` | recipes-42.js | (none) | anim-delay+anim-play | .cl-glowborder / .cl-glowborder | – | NO EFFECT (0/1 animations delayed by +1500ms) | NO EFFECT (0/1 animations paused) | changes |
| 2 | `animated-border-pulse` | recipes-45.js | (none) | anim-delay+anim-play | .cl-bordpulse / .cl-bordpulse | – | NO EFFECT (0/1 animations delayed by +1500ms) | NO EFFECT (0/1 animations paused) | changes |
| 3 | `animated-counter-display` | recipes-51.js | (none) | anim-delay+anim-play |  | JS timing | NO EFFECT (0/0 animations delayed by +1500ms) | NO EFFECT (0/0 animations paused) | NO EFFECT (0/0 animations at 2x duration) |
| 4 | `animated-counter-number` | recipes-44.js | (none) | anim-delay+anim-play |  | JS timing | NO EFFECT (0/0 animations delayed by +1500ms) | NO EFFECT (0/0 animations paused) | NO EFFECT (0/0 animations at 2x duration) |
| 5 | `animated-dots-background` | recipes-53.js | (none) | anim-delay+anim-play | .cl-driftdots::before,.cl-driftdots::after / .cl-driftdots::before,.cl-driftdots | ::before/::after | NO EFFECT (0/2 animations delayed by +1500ms) | NO EFFECT (0/2 animations paused) | changes |
| 6 | `animated-gradient-line` | recipes-47.js | (none) | anim-delay+anim-play | .cl-gradline / .cl-gradline | – | NO EFFECT (0/1 animations delayed by +1500ms) | NO EFFECT (0/1 animations paused) | changes |
| 7 | `animated-pulse-dot-badge` | recipes-44.js | (none) | anim-delay+anim-play | .cl-livebadge-dot / .cl-livebadge-dot | – | NO EFFECT (0/1 animations delayed by +1500ms) | NO EFFECT (0/1 animations paused) | changes |
| 8 | `animated-submit-button` | recipes-42.js | (none) | anim-delay+anim-play | .cl-submitbtn.cl-loading::after / .cl-submitbtn.cl-loading::after | ::before/::after, JS timing | NO EFFECT (0/0 animations delayed by +1500ms) | NO EFFECT (0/0 animations paused) | NO EFFECT (0/0 animations at 2x duration) |
| 9 | `async-submit-button` | recipes-51.js | (none) | anim-delay+anim-play | .cl-loadbtn-loading::after / .cl-loadbtn-loading::after | ::before/::after, JS timing | NO EFFECT (0/0 animations delayed by +1500ms) | NO EFFECT (0/0 animations paused) | NO EFFECT (0/0 animations at 2x duration) |
| 10 | `aurora-borealis-background` | recipes-44.js | (none) | anim-delay+anim-play | .cl-aurora::before / .cl-aurora::before | ::before/::after | NO EFFECT (0/1 animations delayed by +1500ms) | NO EFFECT (0/1 animations paused) | changes |
| 11 | `aurora-gradient-bands` | recipes-53.js | (none) | anim-delay+anim-play | .cl-aurora::before / .cl-aurora::before | ::before/::after | NO EFFECT (0/1 animations delayed by +1500ms) | NO EFFECT (0/1 animations paused) | changes |
| 12 | `bottom-loader-scroll` | recipes-45.js | (none) | anim-delay+anim-play | .cl-infscroll-spinner / .cl-infscroll-spinner | – | NO EFFECT (0/1 animations delayed by +1500ms) | NO EFFECT (0/1 animations paused) | changes |
| 13 | `bouncing-dot-spinner` | recipes-53.js | (none) | anim-delay+anim-play | .cl-pulsedots span / .cl-pulsedots span | – | NO EFFECT (0/3 animations delayed by +1500ms) | NO EFFECT (0/3 animations paused) | changes |
| 14 | `brand-accent-spinner` | recipes-41.js | (none) | anim-delay+anim-play | .cl-spinner / .cl-spinner | – | NO EFFECT (0/1 animations delayed by +1500ms) | NO EFFECT (0/1 animations paused) | changes |
| 15 | `card-content-skeleton` | recipes-46.js | (none) | anim-delay+anim-play | .cl-cardskel-img / .cl-cardskel-line / .cl-cardskel-img,.cl-cardskel-line | – | NO EFFECT (0/4 animations delayed by +1500ms) | NO EFFECT (0/4 animations paused) | changes |
| 16 | `card-shimmer-skeleton` | recipes-41.js | (none) | anim-delay+anim-play | .cl-skel-line / .cl-skel-block / .cl-skel-line,.cl-skel-block | – | NO EFFECT (0/5 animations delayed by +1500ms) | NO EFFECT (0/5 animations paused) | changes |
| 17 | `chat-composing-dots` | recipes-49.js | (none) | anim-delay+anim-play | .cl-typing-bubble span / .cl-typing-bubble span | – | NO EFFECT (0/3 animations delayed by +1500ms) | NO EFFECT (0/3 animations paused) | changes |
| 18 | `chat-typing-dots-indicator` | recipes-41.js | (none) | anim-delay+anim-play | .cl-typing-dot / .cl-typing-dot | – | NO EFFECT (0/3 animations delayed by +1500ms) | NO EFFECT (0/3 animations paused) | changes |
| 19 | `circular-spinner-with-label` | recipes-43.js | (none) | anim-delay+anim-play | .cl-spinlabel-ring / .cl-spinlabel-ring | – | NO EFFECT (0/1 animations delayed by +1500ms) | NO EFFECT (0/1 animations paused) | changes |
| 20 | `content-fade-transition` | recipes-45.js | (none) | anim-delay+anim-play | .cl-fadetrans-placeholder / .cl-fadetrans-placeholder | – | NO EFFECT (0/1 animations delayed by +1500ms) | NO EFFECT (0/1 animations paused) | changes |
| 21 | `content-skeleton-loader` | recipes-51.js | (none) | anim-delay+anim-play | .cl-skel-line / .cl-skel-line | – | NO EFFECT (0/3 animations delayed by +1500ms) | NO EFFECT (0/3 animations paused) | changes |
| 22 | `cursor-sparkle-trail` | recipes-50.js | (none) | anim-delay+anim-play | .cl-sparkle / .cl-sparkle | JS timing | NO EFFECT (0/0 animations delayed by +1500ms) | NO EFFECT (0/0 animations paused) | NO EFFECT (0/0 animations at 2x duration) |
| 23 | `deal-countdown-strip` | recipes-43.js | (none) | anim-delay+anim-play |  | JS timing | NO EFFECT (0/0 animations delayed by +1500ms) | NO EFFECT (0/0 animations paused) | NO EFFECT (0/0 animations at 2x duration) |
| 24 | `endless-scroll-loader` | recipes-53.js | (none) | anim-delay+anim-play | .cl-infscroll-spinner / .cl-infscroll-spinner | – | NO EFFECT (0/1 animations delayed by +1500ms) | NO EFFECT (0/1 animations paused) | changes |
| 25 | `fade-in-up-section` | recipes-45.js | (none) | anim-delay+anim-play | .cl-fadeinup / .cl-fadeinup | – | NO EFFECT (0/1 animations delayed by +1500ms) | NO EFFECT (0/1 animations paused) | changes |
| 26 | `fade-up-stagger-group` | recipes-52.js | (none) | anim-delay+anim-play | .cl-stagger-item / .cl-stagger-item | – | NO EFFECT (0/3 animations delayed by +1500ms) | NO EFFECT (0/3 animations paused) | changes |
| 27 | `floating-orbs-animation` | recipes-44.js | (none) | anim-delay+anim-play | .cl-orb / .cl-orb | – | NO EFFECT (0/3 animations delayed by +1500ms) | NO EFFECT (0/3 animations paused) | changes |
| 28 | `floating-particle-dots` | recipes-50.js | (none) | anim-delay+anim-play | .cl-particle / .cl-particle | – | NO EFFECT (1/5 animations delayed by +1500ms) | NO EFFECT (0/5 animations paused) | changes |
| 29 | `ghost-content-card` | recipes-49.js | (none) | anim-delay+anim-play | .cl-skelcard-img / .cl-skelcard-line / .cl-skelcard-img,.cl-skelcard-line | – | NO EFFECT (0/3 animations delayed by +1500ms) | NO EFFECT (0/3 animations paused) | changes |
| 30 | `gradient-border-feature-card` | recipes-51.js | (none) | anim-delay+anim-play | .cl-gradbordercard / .cl-gradbordercard | – | NO EFFECT (0/1 animations delayed by +1500ms) | NO EFFECT (0/1 animations paused) | changes |
| 31 | `gradient-border-info-card` | recipes-48.js | (none) | anim-delay+anim-play | .cl-gradborder / .cl-gradborder | – | NO EFFECT (0/1 animations delayed by +1500ms) | NO EFFECT (0/1 animations paused) | changes |
| 32 | `gradient-mesh-hero-section` | recipes-44.js | (none) | anim-delay+anim-play | .cl-meshhero-bg / .cl-meshhero-bg | – | NO EFFECT (0/1 animations delayed by +1500ms) | NO EFFECT (0/1 animations paused) | changes |
| 33 | `gradient-text-heading` | recipes-42.js | (none) | anim-delay+anim-play | .cl-gradtext / .cl-gradtext | – | NO EFFECT (0/1 animations delayed by +1500ms) | NO EFFECT (0/1 animations paused) | changes |
| 34 | `gradient-wave-background` | recipes-45.js | (none) | anim-delay+anim-play | .cl-gradwave-shape / .cl-gradwave-shape | – | NO EFFECT (0/1 animations delayed by +1500ms) | NO EFFECT (0/1 animations paused) | changes |
| 35 | `guided-feature-callout` | recipes-47.js | (none) | anim-delay+anim-play | .cl-spotlight-ring / .cl-spotlight-ring | – | NO EFFECT (0/1 animations delayed by +1500ms) | NO EFFECT (0/1 animations paused) | changes |
| 36 | `infinite-scroll-content` | recipes-49.js | (none) | anim-delay+anim-play | .cl-infscroll-dot / .cl-infscroll-dot | – | NO EFFECT (0/3 animations delayed by +1500ms) | NO EFFECT (0/3 animations paused) | changes |
| 37 | `integrations-orbit` | recipes-17.js | `.clh-orbit` | anim-speed | .clh-orbit .ring / .clh-orbit .ring | – | NO EFFECT (0/2 animations delayed by +1500ms) | NO EFFECT (0/2 animations paused) | NO EFFECT (0/2 animations at 2x duration) |
| 38 | `lazy-image-placeholder` | recipes-43.js | (none) | anim-delay+anim-play | .cl-lazyimg-placeholder / .cl-lazyimg-placeholder | – | NO EFFECT (0/1 animations delayed by +1500ms) | NO EFFECT (0/1 animations paused) | changes |
| 39 | `left-entrance-panel` | recipes-49.js | (none) | anim-delay+anim-play | .cl-slidein / .cl-slidein | – | NO EFFECT (0/1 animations delayed by +1500ms) | NO EFFECT (0/1 animations paused) | changes |
| 40 | `left-entry-slide` | recipes-51.js | (none) | anim-delay+anim-play | .cl-slideinl / .cl-slideinl | – | NO EFFECT (0/1 animations delayed by +1500ms) | NO EFFECT (0/1 animations paused) | changes |
| 41 | `like-heart-animation` | recipes-53.js | (none) | anim-delay+anim-play | .cl-heartbtn-liked span:first-child / .cl-heartbtn-liked span:first-child | – | NO EFFECT (0/0 animations delayed by +1500ms) | NO EFFECT (0/0 animations paused) | NO EFFECT (0/0 animations at 2x duration) |
| 42 | `mesh-gradient-blob` | recipes-43.js | (none) | anim-delay+anim-play | .cl-meshblob-shape / .cl-meshblob-shape | – | NO EFFECT (0/1 animations delayed by +1500ms) | NO EFFECT (0/1 animations paused) | changes |
| 43 | `online-now-counter` | recipes-45.js | (none) | anim-delay+anim-play | .cl-livecnt-dot / .cl-livecnt-dot | – | NO EFFECT (0/1 animations delayed by +1500ms) | NO EFFECT (0/1 animations paused) | changes |
| 44 | `online-users-pulse` | recipes-49.js | (none) | anim-delay+anim-play | .cl-livecnt-dot / .cl-livecnt-dot | – | NO EFFECT (0/1 animations delayed by +1500ms) | NO EFFECT (0/1 animations paused) | changes |
| 45 | `placeholder-card-shell` | recipes-53.js | (none) | anim-delay+anim-play | .cl-skelcard-img / .cl-skelcard-line / .cl-skelcard-img,.cl-skelcard-line | – | NO EFFECT (0/4 animations delayed by +1500ms) | NO EFFECT (0/4 animations paused) | changes |
| 46 | `processing-state-button` | recipes-48.js | (none) | anim-delay+anim-play | .cl-spinbtn-spinner / .cl-spinbtn-spinner | – | NO EFFECT (0/1 animations delayed by +1500ms) | NO EFFECT (0/1 animations paused) | changes |
| 47 | `progress-bar-indeterminate` | recipes-45.js | (none) | anim-delay+anim-play | .cl-indbar-slide / .cl-indbar-slide | – | NO EFFECT (0/1 animations delayed by +1500ms) | NO EFFECT (0/1 animations paused) | changes |
| 48 | `progress-bar-loader` | recipes-52.js | (none) | anim-delay+anim-play | .cl-toploader-bar / .cl-toploader-bar | – | NO EFFECT (0/1 animations delayed by +1500ms) | NO EFFECT (0/1 animations paused) | changes |
| 49 | `pulse-dot-loader` | recipes-48.js | (none) | anim-delay+anim-play | .cl-pulsedots span / .cl-pulsedots span | – | NO EFFECT (0/3 animations delayed by +1500ms) | NO EFFECT (0/3 animations paused) | changes |
| 50 | `pulsing-dot-loader` | recipes-44.js | (none) | anim-delay+anim-play | .cl-pulsedot / .cl-pulsedot | – | NO EFFECT (0/3 animations delayed by +1500ms) | NO EFFECT (0/3 animations paused) | changes |
| 51 | `pulsing-fresh-badge` | recipes-53.js | (none) | anim-delay+anim-play | .cl-newbadge / .cl-newbadge | – | NO EFFECT (0/1 animations delayed by +1500ms) | NO EFFECT (0/1 animations paused) | changes |
| 52 | `pulsing-glow-orb` | recipes-51.js | (none) | anim-delay+anim-play | .cl-glorb / .cl-glorb | – | NO EFFECT (0/1 animations delayed by +1500ms) | NO EFFECT (0/1 animations paused) | changes |
| 53 | `rainbow-rim-card` | recipes-43.js | (none) | anim-delay+anim-play | .cl-gradborder / .cl-gradborder | – | NO EFFECT (0/1 animations delayed by +1500ms) | NO EFFECT (0/1 animations paused) | changes |
| 54 | `realtime-user-pulse` | recipes-52.js | (none) | anim-delay+anim-play | .cl-visitors-dot / .cl-visitors-dot | – | NO EFFECT (0/1 animations delayed by +1500ms) | NO EFFECT (0/1 animations paused) | changes |
| 55 | `ripple-effect-button` | recipes-49.js | (none) | anim-delay+anim-play | .cl-ripbtn:active::after / .cl-ripbtn:active::after | ::before/::after | NO EFFECT (0/0 animations delayed by +1500ms) | NO EFFECT (0/0 animations paused) | NO EFFECT (0/0 animations at 2x duration) |
| 56 | `rotate-in-card` | recipes-53.js | (none) | anim-delay+anim-play | .cl-rotatein / .cl-rotatein | – | NO EFFECT (0/1 animations delayed by +1500ms) | NO EFFECT (0/1 animations paused) | changes |
| 57 | `rotating-words-headline` | recipes-45.js | (none) | anim-delay+anim-play |  | JS timing | NO EFFECT (0/0 animations delayed by +1500ms) | NO EFFECT (0/0 animations paused) | NO EFFECT (0/0 animations at 2x duration) |
| 58 | `scale-bounce-entrance` | recipes-42.js | (none) | anim-delay+anim-play | .cl-bouncein-box / .cl-bouncein-box | – | NO EFFECT (0/1 animations delayed by +1500ms) | NO EFFECT (0/1 animations paused) | changes |
| 59 | `scale-fade-in-card` | recipes-53.js | (none) | anim-delay+anim-play | .cl-scalefade / .cl-scalefade | – | NO EFFECT (0/1 animations delayed by +1500ms) | NO EFFECT (0/1 animations paused) | changes |
| 60 | `sequential-fade-in-grid` | recipes-46.js | (none) | anim-delay+anim-play | .cl-staggergrid-item / .cl-staggergrid-item | – | NO EFFECT (0/6 animations delayed by +1500ms) | NO EFFECT (0/6 animations paused) | changes |
| 61 | `shimmer-loading-button` | recipes-43.js | (none) | anim-delay+anim-play | .cl-shimmerbtn-shine / .cl-shimmerbtn-shine | – | NO EFFECT (0/1 animations delayed by +1500ms) | NO EFFECT (0/1 animations paused) | changes |
| 62 | `shimmer-placeholder-card` | recipes-43.js | (none) | anim-delay+anim-play | .cl-skelcard-img / .cl-skelcard-img | – | NO EFFECT (0/1 animations delayed by +1500ms) | NO EFFECT (0/1 animations paused) | changes |
| 63 | `skeleton-text-block` | recipes-47.js | (none) | anim-delay+anim-play | .cl-skeltxt-line / .cl-skeltxt-line | – | NO EFFECT (0/3 animations delayed by +1500ms) | NO EFFECT (0/3 animations paused) | changes |
| 64 | `skeleton-text-lines` | recipes-47.js | (none) | anim-delay+anim-play | .cl-skeltxt-line / .cl-skeltxt-line | – | NO EFFECT (0/4 animations delayed by +1500ms) | NO EFFECT (0/4 animations paused) | changes |
| 65 | `slide-in-from-left` | recipes-47.js | (none) | anim-delay+anim-play | .cl-slideinleft / .cl-slideinleft | – | NO EFFECT (0/1 animations delayed by +1500ms) | NO EFFECT (0/1 animations paused) | changes |
| 66 | `slide-up-reveal-card` | recipes-44.js | (none) | anim-delay+anim-play | .cl-slideup / .cl-slideup | – | NO EFFECT (0/1 animations delayed by +1500ms) | NO EFFECT (0/1 animations paused) | changes |
| 67 | `spinner-ring-loader` | recipes-50.js | (none) | anim-delay+anim-play | .cl-ringload-ring / .cl-ringload-ring | – | NO EFFECT (0/1 animations delayed by +1500ms) | NO EFFECT (0/1 animations paused) | changes |
| 68 | `stacked-alert-toasts` | recipes-51.js | (none) | anim-delay+anim-play | .cl-toast / .cl-toast | – | NO EFFECT (0/0 animations delayed by +1500ms) | NO EFFECT (0/0 animations paused) | NO EFFECT (0/0 animations at 2x duration) |
| 69 | `stagger-fade-grid` | recipes-43.js | (none) | anim-delay+anim-play | .cl-staggerfade-item / .cl-staggerfade-item | – | NO EFFECT (0/6 animations delayed by +1500ms) | NO EFFECT (0/6 animations paused) | changes |
| 70 | `stagger-fade-in-cards` | recipes-42.js | (none) | anim-delay+anim-play | .cl-sf-card / .cl-sf-card | – | NO EFFECT (0/3 animations delayed by +1500ms) | NO EFFECT (0/3 animations paused) | changes |
| 71 | `submit-processing-button` | recipes-45.js | (none) | anim-delay+anim-play | .cl-loadbtn-spinner / .cl-loadbtn-spinner | JS timing | NO EFFECT (0/0 animations delayed by +1500ms) | NO EFFECT (0/0 animations paused) | NO EFFECT (0/0 animations at 2x duration) |
| 72 | `success-toast-notification` | recipes-44.js | (none) | anim-delay+anim-play | .cl-successtoast / .cl-successtoast | – | NO EFFECT (0/0 animations delayed by +1500ms) | NO EFFECT (0/0 animations paused) | NO EFFECT (0/0 animations at 2x duration) |
| 73 | `table-row-skeleton` | recipes-46.js | (none) | anim-delay+anim-play | .cl-tblskel-cell / .cl-tblskel-cell | – | NO EFFECT (0/9 animations delayed by +1500ms) | NO EFFECT (0/9 animations paused) | changes |
| 74 | `three-dot-loader` | recipes-47.js | (none) | anim-delay+anim-play | .cl-threedot / .cl-threedot | – | NO EFFECT (0/3 animations delayed by +1500ms) | NO EFFECT (0/3 animations paused) | changes |
| 75 | `ticket-availability-timer` | recipes-46.js | (none) | anim-delay+anim-play | .cl-tickettimer-urgency / .cl-tickettimer-urgency | – | NO EFFECT (0/1 animations delayed by +1500ms) | NO EFFECT (0/1 animations paused) | changes |
| 76 | `trail-sparkle-effect` | recipes-43.js | (none) | anim-delay+anim-play | .cl-sparkle-particle / .cl-sparkle-particle | JS timing | NO EFFECT (0/0 animations delayed by +1500ms) | NO EFFECT (0/0 animations paused) | NO EFFECT (0/0 animations at 2x duration) |
| 77 | `typewriter-heading` | recipes-43.js | (none) | anim-delay+anim-play | .cl-typewriter-cursor / .cl-typewriter-cursor | JS timing | NO EFFECT (0/1 animations delayed by +1500ms) | NO EFFECT (0/1 animations paused) | changes |
| 78 | `typewriter-heading-effect` | recipes-50.js | (none) | anim-delay+anim-play | .cl-typewriter / .cl-typewriter | – | NO EFFECT (0/2 animations delayed by +1500ms) | NO EFFECT (0/2 animations paused) | changes |
| 79 | `typewriter-label-text` | recipes-48.js | (none) | anim-delay+anim-play | .cl-tw-cursor / .cl-tw-cursor | – | NO EFFECT (0/1 animations delayed by +1500ms) | NO EFFECT (0/1 animations paused) | changes |
| 80 | `typewriter-text-effect` | recipes-42.js | (none) | anim-delay+anim-play | .cl-tw-cursor / .cl-tw-cursor | JS timing | NO EFFECT (0/1 animations delayed by +1500ms) | NO EFFECT (0/1 animations paused) | changes |
| 81 | `typing-animation-headline` | recipes-46.js | (none) | anim-delay+anim-play | .cl-typewriter-cursor / .cl-typewriter-cursor | JS timing | NO EFFECT (0/1 animations delayed by +1500ms) | NO EFFECT (0/1 animations paused) | changes |
| 82 | `typing-indicator-dots` | recipes-51.js | (none) | anim-delay+anim-play | .cl-typing span / .cl-typing span | – | NO EFFECT (0/3 animations delayed by +1500ms) | NO EFFECT (0/3 animations paused) | changes |
| 83 | `zoom-bounce-entrance` | recipes-45.js | (none) | anim-delay+anim-play | .cl-zoombounce / .cl-zoombounce | – | NO EFFECT (0/1 animations delayed by +1500ms) | NO EFFECT (0/1 animations paused) | changes |
| 84 | `zoom-in-bounce-effect` | recipes-50.js | (none) | anim-delay+anim-play | .cl-zoombounce / .cl-zoombounce | – | NO EFFECT (0/1 animations delayed by +1500ms) | NO EFFECT (0/1 animations paused) | changes |
