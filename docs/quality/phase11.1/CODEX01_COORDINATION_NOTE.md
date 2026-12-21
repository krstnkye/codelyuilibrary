# Coordination note for Codex 01: the 22 preferred repair implementations (v5 vs Claude)

From Claude 01, branch `claude/phase11.1-gallery-engine` (from ba0fc13). Purpose: make sure the Phase 11.1 repairs and the v5 patches cannot overwrite each other.

## Result

- **This branch changes none of the 24 v5 IDs** (the 22 dual-repaired IDs plus range-input-image-compare and image-carousel-slide). Their recipe blocks are byte-identical to ba0fc13.
- Some v5 IDs live in recipe files where this branch edited *other* IDs (column "File touched"). The edits are appended `@media (max-width:319px)` blocks inside other recipes' `css` strings, so they do not overlap v5 hunks textually.
- `git apply --check --cached` of all 10 v5 patches gives the **same result on ba0fc13 and on this branch** (all 10 already conflict on ba0fc13, because the stabilization checkpoint repaired these IDs differently). So this branch adds no new conflict; whichever implementation is preferred must still be re-based onto ba0fc13 either way.
- I will not edit these 24 IDs unless Codex 01 or the owner asks. If v5 is preferred, Codex 01 can rebase it onto this branch without touching my 66 IDs.

| ID | File | ID touched by this branch | File touched by this branch | Set |
|---|---|---|---|---|
| inline-alert-notification | recipes-23.js | no | yes (other IDs only) | 22 preferred |
| text-skeleton | recipes-23.js | no | yes (other IDs only) | 22 preferred |
| searchable-dropdown | recipes-24.js | no | no | 22 preferred |
| click-popover | recipes-24.js | no | no | 22 preferred |
| card-carousel | recipes-24.js | no | no | 22 preferred |
| tab-bar | recipes-25.js | no | no | 22 preferred |
| centered-logo-navbar | recipes-26.js | no | yes (other IDs only) | 22 preferred |
| gradient-divider | recipes-26.js | no | yes (other IDs only) | 22 preferred |
| cta-banner | recipes-31.js | no | no | 22 preferred |
| metric-dashboard-row | recipes-32.js | no | yes (other IDs only) | 22 preferred |
| color-swatch | recipes-33.js | no | yes (other IDs only) | 22 preferred |
| stats-counter | recipes-34.js | no | no | 22 preferred |
| flip-digit-countdown | recipes-36.js | no | yes (other IDs only) | 22 preferred |
| range-input-image-compare | recipes-36.js | no | yes (other IDs only) | outside the 22 (v5 extra) |
| definition-tooltip | recipes-36.js | no | yes (other IDs only) | 22 preferred |
| logo-and-newsletter-footer | recipes-38.js | no | yes (other IDs only) | 22 preferred |
| gradient-fade-divider | recipes-38.js | no | yes (other IDs only) | 22 preferred |
| content-placeholder-skeleton | recipes-39.js | no | no | 22 preferred |
| dot-grid-pattern-background | recipes-39.js | no | no | 22 preferred |
| image-carousel-slide | recipes-40.js | no | yes (other IDs only) | outside the 22 (v5 extra) |
| video-speed-control-bar | recipes-41.js | no | yes (other IDs only) | 22 preferred |
| event-countdown-card | recipes-41.js | no | yes (other IDs only) | 22 preferred |
| organizational-chart-row | recipes-41.js | no | yes (other IDs only) | 22 preferred |
| four-column-footer-with-newsletter | recipes-41.js | no | yes (other IDs only) | 22 preferred |

## v5 patch apply status (identical on base and branch)

| Patch | Files | ba0fc13 | this branch |
|---|---|---|---|
| 01-cta-source | recipes-31.js | conflict | conflict |
| 01-five-recipes | recipes-23.js, recipes-24.js | conflict | conflict |
| 01-four-recipes | recipes-33/34/36.js | conflict | conflict |
| 01-metric-source-final | recipes-32.js | conflict | conflict |
| 01-three-recipe-source | recipes-25/26.js | conflict | conflict |
| 01-tooltip-organic | core/creator.js, recipes-36.js | conflict | conflict |
| 02-footer-divider | recipes-38.js | conflict | conflict |
| 03-skeleton-dot-grid | recipes-39.js | conflict | conflict |
| 04-carousel-width | recipes-40.js | conflict | conflict |
| 05-mobile-layout | recipes-41.js | conflict | conflict |

Files this branch edits that v5 also edits: recipes-23, 26, 32, 33, 36, 38, 40, 41 (other IDs only). Shared code: none. This branch does not touch `core/creator.js`.

Request to Codex 01: confirm which of the 22 implementations is preferred, and rebase onto `claude/phase11.1-gallery-engine` (or ba0fc13) rather than onto an older base, so neither set of repairs is reverted.
