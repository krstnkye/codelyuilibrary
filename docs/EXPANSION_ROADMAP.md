# Codely expansion roadmap

## Architecture destination

The current UI should remain recognizable while the data layer evolves:

```text
Versioned registry source
  -> validation and approval gates
  -> lightweight metadata index
  -> category/family chunks
  -> on-demand component source
  -> sandboxed preview and copy output
```

At scale, the browser should initially receive only navigation metadata, search fields, and preview thumbnails. Full HTML/CSS/JavaScript source should load only when a component is opened.

The proposed category targets in the ecosystem brief sum to **2,110 components**. That is a planning ceiling, not the current count; category totals may change as usefulness and review cost become clearer.

## Phase 1 — Foundation (329 components)

Status: in progress.

- Preserve the existing runtime and visual identity.
- Maintain a complete machine-readable inventory.
- Enforce unique IDs, valid categories, required fields, parseable JavaScript, and exact-duplicate detection.
- Define a versioned component schema and draft/approval workflow.
- Add accessibility, responsive, reduced-motion, visual, licensing, and duplicate-review gates.
- Confirm provenance for the existing library.
- Replace hardcoded counts and collection membership with registry-derived values.
- Add browser smoke tests and representative screenshot tests.

Exit criteria: the 329-component baseline is reproducible, validated, documented, and safe to migrate.

## Phase 2 — Scalable runtime and discovery

Status: core runtime and discovery complete; thumbnail and scale testing remain.

- [x] Split metadata from component source.
- [x] Load category/family chunks on demand.
- Replace the render-all library page with pagination or virtualization.
- [x] Generate a compact search index with fuzzy ranking and filters.
- [x] Make filter state shareable in the URL.
- Derive collections, category totals, related components, and compatibility labels from registry data.
- Add thumbnail generation so browsing does not require hundreds of live iframes.

Exit criteria: a synthetic 2,000-component dataset remains fast on desktop and mobile without loading all source.

## Phase 3 — Reach 500 approved components

Add 171 reviewed components in batches of 25–50. Prioritize genuine coverage gaps:

1. Authentication and account flows.
2. Dashboard, table, chart, and data-display foundations.
3. E-commerce building blocks.
4. Empty states, error pages, and onboarding.
5. AI chat and assistant interfaces.
6. Deeper buttons, cards, heroes, navigation, forms, and loading families.

Each batch must include multiple design universes and must not count color-only variations.

## Phase 4 — Customization and Remix foundations

- [x] Add a first local Remix route using the same preview and export path as Playground.
- [x] Save component remixes locally as separate user-owned records.
- Add explicit per-component customization schemas using CSS custom properties and typed controls.
- Update preview and copy output from the same normalized state.
- Add reset, presets, randomization, light/dark backgrounds, state preview, and motion controls.
- Store remixes separately from official registry entries.
- Treat AI results as editable drafts until validation and approval.

## Phase 5 — Reach 750–1,000 approved components

- Expand motion, typography, backgrounds, media, galleries, creative layouts, and marketing sections.
- Introduce selected framework-native implementations only where they are real and tested.
- Add curated collections generated from registry queries.
- Add compatibility and dependency filters.

## Phase 6 — Reach 1,500 approved components

- Expand application interfaces, dashboards, complete website sections, creative developer tools, and advanced interactive experiences.
- Run a complete performance, accessibility, provenance, and duplication audit.
- Measure search relevance and discovery success.

## Phase 7 — Reach 2,000+ approved components

- Complete remaining design-universe coverage.
- Add specialized and experimental collections.
- Introduce retrieval-backed Codely AI recommendations and secure server-side Remix generation.
- Publish verified framework-specific families where demand justifies maintenance.

## Path to 5,000–10,000

The official curated count should grow slowly; the larger number should primarily come from typed customization and user-owned remixes. A sustainable product can offer 2,000 approved designs plus far more configurations without pretending trivial permutations are separate components.

Required infrastructure at this scale:

- Immutable versioned registry records.
- Object storage or CDN for source chunks and thumbnails.
- Prebuilt search indexes.
- Automated visual, accessibility, and dependency checks.
- Deprecation and migration policy.
- Component ownership and review history.
- Analytics that identify useful families rather than rewarding raw count.

## Creative intelligence and innovation track

Detail: [product-experience/INNOVATION_ROADMAP.md](product-experience/INNOVATION_ROADMAP.md) (Claude 02, revision 2 2026-12-21, baseline URC-01 candidate `d9b59e2`).

This track runs alongside the component phases above and follows the same rule: extend existing modules, no new top-level pages. Summary:

- Design identity extends the existing Brand Kit / Creator direction / project `designSystem` shape. The experimental `core/design-genome.js` adds motion and type-scale layers, versioned import/export, measured contrast audit and accessible variants, and bridges the Design Atlas and Motion Director shapes that arrived with the URC-01 candidate, without a fourth token system.
- Creator remains the single visual editor. Studio and Motion tools are now on the URC-01 candidate; the next step is connecting them (one Studio sidebar entry instead of ten, Studio output into Brand Kits, Creator and Projects), not adding tools.
- Component intelligence starts with accurate metadata in the existing registry and Ask Codely tools; embeddings only if measured search results justify them.
- Experimental web technology lives in Codely 2050 with documented fallbacks.
- Order: isolated engine work during URC-01; Studio navigation consolidation, Brand Kit/Creator integration and Project Command Center after URC-01; discovery, timelines and portable formats after beta; research last.
