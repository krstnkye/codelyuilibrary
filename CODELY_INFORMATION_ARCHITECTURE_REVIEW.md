# Codely information architecture review

Date: 2026-12-13. Branch `claude/strict-product-audit`. Evidence: crawl of every in-app link while signed in, plus source of `app.js`, `platform/*.js`, `core/registry.js`.

## Route inventory (35 destinations)

| Group (new sidebar) | Route | Renderer | Data source | Status |
|---|---|---|---|---|
| Discover | `#home` | `platform/library.js` V.home | registry | Keep |
| Discover | `#components` (+ `/category`) | explorer preset | registry (all) | Keep, primary browse |
| Discover | `#sections` | explorer preset `section:true` | registry `isSection` | Keep as filter view |
| Discover | `#templates` | `platform/library.js` | 3 composed pages + packs | Keep, expand |
| Discover | `#animations` | explorer preset `animation:true` | registry `isAnimation` (any `@keyframes`) | Keep, fix tagging |
| Discover | `#prompts` | `platform/prompts.js` | 42 prompts | Keep |
| Create | `#playground` | lab.js / workspace | local draft | Keep |
| Create | `#ai` | `platform/studio.js` | `/api/ai` or demo | Keep |
| Create | `#brand-kits` | workspace | local store | Keep, redesign |
| Check & Fix | `#a11y` | workspace | `core/a11y.js` | Keep |
| Check & Fix | `#checker` | legacy `app.js` | rules | Merge candidate |
| Check & Fix | `#doctor` | legacy `app.js` | rules | Merge candidate |
| Workspace | `#dashboard`, `#projects`, `#collections`, `#favorites`, `#recent`, `#account`, `#settings` | workspace/account | local store + account API | Keep |
| Learn | `#learn` | `content/learn.js` | 12 lessons | Keep, expand |
| Learn › Platform guides | `#platform-{systeme,highlevel,wordpress,wix,shopify,webflow,squarespace,clickfunnels,kartra}` | legacy | static guides | Keep as guides |
| More tools | `#finder`, `#library`, `#explore`, `#studio` | lab.js / legacy | registry / mascot | Keep routes, de-emphasise |
| Not in nav | `#create`, `#creator`, `#configurator`, `#showcase`, `#pricing`, `#about`, `#share`, `#search`, `#brand` (legacy brand form), `#saved`, `#admin` | various | | Reachable by link |

## Before and after

Before: 34 sidebar links in DISCOVER (5), BUILD (5), WORKSPACE (6), PLATFORM GUIDES (9), CLASSIC TOOLS (7), plus a 6-link top nav repeating the sidebar. My Account was not a nav item.

After (`002c28d`): DISCOVER (6), CREATE (3), CHECK & FIX (3), WORKSPACE (7, including **My Account** and Recently Used), LEARN (1), and two collapsible groups: Platform guides (9) and More tools (4). The top nav appears only when the sidebar is hidden. A collapsed group opens automatically when one of its pages is active. No route was removed or renamed.

## Redundancy comparisons

### Components vs Code Library vs Component Explorer vs Find My Component

| | Components | Code Library | Explorer | Find My Component |
|---|---|---|---|---|
| Input | search box, category, sort, filters in URL | click a category tile | search + level/style/motion/code dropdowns + category chips | 4 multiple-choice questions |
| Output | card grid with live previews, detail page | category grid then legacy list | card grid (text previews), legacy drawer | short recommendation list |
| Data | `CX.reg` (all recipes) | `CL_R`, older 57-category taxonomy | `CL_R` | `CL_R` |
| Unique value | canonical browse, shareable filters, new detail page | none beyond Components | style/motion filters not in Components | guided choice for beginners |
| Recommendation | **Primary** | Retire from nav (done), later redirect `#library` → `#components` | Move its style/motion filters into Components, then redirect | Keep as a beginner entry point ("Help me choose" button on Components) |

### Code Checker vs Code Doctor vs Accessibility Check

| | Code Checker | Code Doctor | Accessibility Check |
|---|---|---|---|
| Input | HTML, CSS, JS boxes + platform + selector | one mixed code box + issue type | HTML, CSS, JS or a library component |
| Output | list of errors/warnings/tips | applied fixes, tips, corrected code | severity-ordered a11y findings with a live preview |
| Engine | about 12 regex/structure rules | about 10 rules, 4 auto-fixes | DOM audit in sandbox (`core/a11y.js`) |
| Overlap | Doctor re-runs the same smart-quote and brace rules | Checker's rules | distinct |
| Recommendation | **Merge Checker and Doctor** into one "Code Check & Fix" page: Check tab (current Checker), Fix tab (current Doctor), both routes kept as tab deep links. Needs founder approval. | | Keep separate |

### Components vs Sections vs Animations

They are the same explorer with presets. The split is useful as navigation, but "Animations" is computed from `@keyframes`, so static components with a decorative pulse appear there while hover effects driven by transitions do not. Recommendation: an explicit `kind` field (`component`, `section`, `motion`) set in the Component Factory, with Animations meaning "motion behaviours you can apply". Owner: Agent 01 (schema), Agent 02 (filter wiring).

### Platform guides

Nine pages with manual paste instructions per builder. They do not connect, publish or verify. Their existence is justified only as guides, so they now sit under Learn › Platform guides, and the homepage logos should say "Manual guide". Do not claim universal compatibility.

### Mascot Studio

A viewer for the mascot's ten states. Useful to the brand owner and to developers wiring states, not a member task. Now under More tools.

## Consolidations that need founder approval

1. Merge Code Checker and Code Doctor into one page with two tabs (routes kept).
2. Redirect `#library` and `#explore` to `#components` once Explorer's style/motion filters exist there.
3. Retire the legacy `#brand` form in favour of Brand Kits after checking that no saved `codely-brand` data would be stranded (needs a one-time import).

No data, link or route is lost by any of these; each keeps the old hash as an alias.
