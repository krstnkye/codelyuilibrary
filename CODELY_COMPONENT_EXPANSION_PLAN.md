# Codely component expansion plan

## Verified counts (2026-12-13)

| Count | Value | Evidence |
|---|---|---|
| Starting approved components (baseline `8deae09`) | 809 | lint, Knowledge Core |
| Recovered candidates from earlier Claude work (`a551793`, recipes-23..36) | 429 | handoff bundle |
| Approved from that batch | 280 | `factory/batches/claude-recovery-23-36.json` |
| Held back: named variants ("II/III") | 46 | same file |
| Held back: serious accessibility findings | 102 | same file |
| Held back: further near-duplicate | 1 | same file |
| **Current approved components** | **1,089** | `npm run check`: 1,089 recipes, 1,233 Knowledge resources |
| Page templates | 3 | Templates page |
| Curated packs | 4 shown on Templates | Templates page |
| Codely 2050 experiences / concepts | counted separately by Agent 01 | not counted here |

Sections and Animations are filtered views of the same components and are not added to the total.

## Checkpoints

| Checkpoint | Target | Status |
|---|---|---|
| 1 | 1,000 | **Reached: 1,089** (pending Agent 03 acceptance) |
| 2 | 1,250 | next |
| 3 | 1,500 | |
| 4 | 1,800 | minimum target |
| 5 | 2,000 | preferred |
| 6 | 2,200+ | only with quality and performance acceptance |

## How to get from 1,089 to 1,800+

1. **Repair the 102 held-back components** (mostly contrast and missing labels). These are original and otherwise working; most need a colour or a label. Expected yield about 90 → about 1,180.
2. **Fill thin categories** with new original work, about 120–160 per checkpoint, 20–40 per batch. Priorities from `CODELY_COMPONENT_CATEGORY_MATRIX.md`: funnels and conversion (lead capture, booking, offer stack, order summary, webinar, thank-you), ecommerce (variant selector, cart, filters, order tracking, reviews), application UI (settings, command palette, data tables, onboarding, task boards), editorial and bento layouts, accessible utilities (skip links, error summaries, focus patterns), and motion behaviours as a distinct kind.
3. **Visual direction coverage**: each new category batch spans at least four directions (minimal, editorial, SaaS, brutalist, organic, luxury, retro, cyber, Swiss, playful). A colour swap is a variant, not a new component.
4. **Templates and packs** (counted separately): 12 page templates (portfolio, agency, SaaS, local business, coach, ecommerce product, lead magnet, sales page, creator link page, product launch, dashboard shell, app settings) composed from approved component ids; 6 packs, each solving one job (for example "Webinar funnel": registration, reminder, replay, thank-you).
5. **Performance**: before passing 1,250, load recipe files per category on demand (`runtime-loader.js` exists) so the first load does not grow with the library. The current eager load is 1.85 MB raw (450 KB gzip).

No numeric target counts as reached until the components pass the quality standard and are registered.
