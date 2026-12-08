# Codely component audit

Audit baseline: 329 registered components in 36 categories.

The complete component-by-component inventory is available in:

- `data/component-inventory.csv` for review and filtering.
- `data/component-registry.json` for tooling and future runtime migration.

## Feasibility assessment

The 1,500–2,000 component vision is achievable, and the product can eventually support 5,000–10,000 components. The existing user interface does not need to be discarded, but the current data-loading architecture cannot scale to those totals unchanged.

At present, eight `recipes-*.js` files execute into one global array. The application eagerly downloads and parses every component definition. The classic library view can create a card for every recipe, although iframe previews are deferred with `IntersectionObserver`. Search is a linear name/description/category substring scan. Metadata is limited to short keys, category information is split across files, and framework buttons provide paste instructions rather than distinct framework implementations.

At 2,000 components, a proportional version of the current recipe payload would exceed roughly 2 MB of uncompressed JavaScript before application code, and a render-all library page would create an unnecessarily large DOM. At 5,000–10,000 components, chunked data, indexed search, pagination or virtualization, and on-demand previews are mandatory.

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
- Accent-color replacement already works for most recipes.
- Consistent prefixed selectors and generally self-contained source.

### Risks and gaps

- All component definitions load on every visit.
- The legacy Code Library view is not virtualized.
- Registry fields are too small for design style, family, dependency, licensing, customization, and quality status.
- Per-component accessibility and responsive status have not been verified.
- Reduced-motion coverage is incomplete.
- Current framework selection does not provide real React, Vue, Svelte, Tailwind, or TypeScript source.
- Codely AI is currently a rule-based local helper, not an AI service with registry retrieval.
- Customization is primarily string replacement for accent and ink colors.
- Collections are hardcoded and can drift from the registry.
- Search has no fuzzy matching, faceting, ranking, or shareable filter state.
- There is no continuous integration, browser test suite, screenshot regression suite, or automated accessibility runner.
- Licensing and provenance for the existing 329 must be confirmed before commercial distribution.

## Highest-priority coverage gaps

The current library has no first-class categories for authentication, dashboards, tables, charts, e-commerce, AI chat, onboarding, empty/error states, bento layouts, or 3D experiences. These should be added intentionally rather than forced into loosely related existing categories.

Within existing categories, pagination, tooltips, FAQ, search, stats, timelines, avatars, pricing, testimonials, tabs, alerts, badges, cursor, toggles, and decorative art have the least depth.

## Honest limitations

Producing 1,500–2,000 original, tested components is a multi-session product program. It is not responsible to claim completion after bulk-generating markup. Each 25–50 component batch needs design review, code validation, responsive testing, accessibility review, visual verification, provenance review, and performance measurement.

AI remixing also requires a real model integration, a secure server-side credential boundary, usage controls, source-context retrieval, and a clear distinction between generated drafts and curated components. No secret should be placed in this static frontend.
