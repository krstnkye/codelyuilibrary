# Codely component audit

Audit baseline: 329 registered components in 36 categories.

Current Factory checkpoint (2026-12-11): the editable source contains 809 recipe records across 57 categories, and the generated component registry, metadata index and source chunks now match that source. The 329 figure remains the historical independently reviewed baseline; generated recipe volume is not a substitute for visual, accessibility, provenance or browser approval. `index.html` still loads recipe scripts eagerly, so lazy startup remains an integration task rather than a shipped performance claim. An automated synthetic 2,000-record build/search budget now guards the registry path.

The complete component-by-component inventory is available in:

- `data/component-inventory.csv` for review and filtering.
- `data/component-registry.json` for tooling and future runtime migration.

## Feasibility assessment

The 1,500–2,000 component vision is achievable, and the product can eventually support a larger configuration catalog. The existing user interface does not need to be discarded. The browser now starts from a metadata-only index and fetches full source by category, while the Explorer provides pagination, fuzzy ranking, faceted filters, and shareable state.

Eight `recipes-*.js` files remain the editable legacy source. The Component Factory validates them and generates the browser index plus 36 source chunks. This removes complete source bodies from startup, but browsing still creates live iframe previews for visible cards. Static thumbnails or preview virtualization and a synthetic 2,000-record budget remain necessary before large expansion.

## Verified inventory

| Category | Current |
|---|---:|
| Buttons | 16 |
| Images | 12 |
| Text & Headlines | 20 |
| Scroll Effects | 17 |
| Rows & Sections | 9 |
| Cards | 13 |
| Forms | 10 |
| Background Effects | 14 |
| Hover Effects | 11 |
| Navigation | 12 |
| Modals & Popups | 10 |
| Countdown Timers | 8 |
| Progress & Steps | 8 |
| Social Proof | 9 |
| Video | 8 |
| Footers | 8 |
| Dividers | 8 |
| Loading & Animations | 14 |
| Hero Sections | 10 |
| Glass & Neumorphism | 8 |
| Pricing Tables | 7 |
| Feature Grids | 8 |
| Testimonials & Team | 7 |
| Accordions & FAQ | 6 |
| Tabs & Carousels | 7 |
| Tooltips & Popovers | 5 |
| Alerts & Toasts | 7 |
| Badges & Chips | 7 |
| Avatars & Profiles | 6 |
| Cursor Effects | 7 |
| Toggles & Switches | 7 |
| Counters & Stats | 6 |
| Timelines & Steps | 6 |
| Breadcrumbs & Pagination | 5 |
| Search & Filters | 6 |
| CSS Art & Decor | 7 |
| **Total** | **329** |

## Automated audit results

- Registry errors: 0.
- Exact source duplicates: 0 detected.
- JavaScript-powered components: 131.
- Components with motion or transitions detected: 200.
- Components containing reduced-motion rules: 15.
- Components containing media queries: 35.
- Components compatible with the existing accent replacement: 283.
- Animation implementations currently flagged for missing a component-level reduced-motion fallback: 67.

The automated checks prove structural validity and JavaScript parseability; they do not prove visual quality, semantic accessibility, mobile correctness, licensing, or real framework compatibility. Those require review gates.

## Architecture findings

### Strengths

- Dependency-free static runtime and simple hosting.
- Sandboxed `srcdoc` previews without same-origin privileges.
- Lazy iframe activation for visible recipe cards.
- Existing favorites, recent history, collections, responsive preview sizes, copy-code flow, and a paginated Explorer.
- Metadata-only startup, per-category source chunks, fuzzy search, facets, and shareable filters.
- Shareable component details and a local Remix-to-Playground workflow.
- Accent-color replacement already works for most recipes.
- Consistent prefixed selectors and generally self-contained source.

### Risks and gaps

- The legacy Code Library view is not virtualized, and Explorer cards still use live iframe previews.
- Registry fields are too small for design style, family, dependency, licensing, customization, and quality status.
- Per-component accessibility and responsive status have not been verified.
- Reduced-motion coverage is incomplete.
- Current framework selection does not provide real React, Vue, Svelte, Tailwind, or TypeScript source.
- Codely AI is currently a rule-based local helper, not an AI service with registry retrieval.
- Customization is primarily string replacement for accent and ink colors.
- Collections are hardcoded and can drift from the registry.
- There is no continuous integration, browser test suite, screenshot regression suite, or automated accessibility runner.
- Licensing and provenance for the existing 329 must be confirmed before commercial distribution.

## Highest-priority coverage gaps

The current library has no first-class categories for authentication, dashboards, tables, charts, e-commerce, AI chat, onboarding, empty/error states, bento layouts, or 3D experiences. These should be added intentionally rather than forced into loosely related existing categories.

Within existing categories, pagination, tooltips, FAQ, search, stats, timelines, avatars, pricing, testimonials, tabs, alerts, badges, cursor, toggles, and decorative art have the least depth.

## Honest limitations

Producing 1,500–2,000 original, tested components is a multi-session product program. It is not responsible to claim completion after bulk-generating markup. Each 25–50 component batch needs design review, code validation, responsive testing, accessibility review, visual verification, provenance review, and performance measurement.

AI remixing also requires a real model integration, a secure server-side credential boundary, usage controls, source-context retrieval, and a clear distinction between generated drafts and curated components. No secret should be placed in this static frontend.
