# Codely strict product audit

Auditor: Claude 2 (design, UX and component quality). Date: 2026-12-13.
Branch: `claude/strict-product-audit`, started from `8deae09` (database foundation, contains unified master `e55e877`).

## How this audit was done

- The app ran locally from source (`npm start`, port 8080) with an isolated data folder and two synthetic accounts: a member (`member@example.test`, deliberately long display name) and an admin (`admin@example.test`). No founder or customer data was read or changed. The founder's own localhost install was not reachable from this environment; everything below is from this isolated copy of the same commit.
- A Playwright crawler signed in, collected every in-app link (35 routes plus 30 component/category deep links) and opened each at 1440 px and 390 px, recording the `<h1>`, horizontal overflow and console/page errors. Representative routes were then checked at 360, 768, 1024 and 1280 px, in the admin console, and with reduced motion emulated.
- Functional checks were done by typing into tools (Code Checker, Code Doctor) and reading the result, not by reading source alone. Source was read afterwards to explain causes.
- Not tested in this batch: real AI provider output (no key is configured, the app runs in labelled demo mode), browser zoom at 200 %, screen-reader output, Safari/Firefox, light and midnight themes on every page (only spot-checked), and live performance metrics (LCP/INP). These are marked **unverified** where they matter.

Severity: **S1** blocks release or misleads users about results, **S2** clearly hurts a core task, **S3** friction or inconsistency, **S4** polish.

## Baseline facts (verified)

| Item | Value | Evidence |
|---|---|---|
| Component recipes at start | 809 | `npm run lint`, Knowledge Core sync |
| Categories | 57 in the registry; the Components page shows about 36 groups | `npm run check`; Components sidebar |
| Prompts in Knowledge Core | 42 | `npm run check` |
| Lessons | 12 | `content/learn.js`, Learn page |
| Page templates | 3 (composed from library sections) plus curated packs | Templates page |
| Automated tests | 132/132 unit, 145 browser checks pass, 1 browser check fails on both baseline and this branch (see Handoff) | `npm test`, `npm run e2e` |
| Console/page errors on 35 routes | 0 (one blocked third-party image host in a hero preview) | crawler |
| Horizontal overflow at 390 px | 0 of 21 primary routes | crawler |

## Global shell

| # | Finding | Sev | Evidence | Status |
|---|---|---|---|---|
| G1 | Header search collapsed to about 100 px at 1440 px. Its icon and the `Ctrl K` hint overlapped, and the first top link ("Create") was partly hidden under the search box. | S2 | Screenshot of any page at 1440 px before `002c28d` | **Fixed** (`002c28d`): search keeps 220 px minimum above 560 px |
| G2 | Top links (Create, Components, Playground, Templates, Learn, Projects) duplicate the sidebar on every desktop page and caused G1. | S3 | Header and sidebar side by side | **Fixed**: top links show only when the sidebar is hidden |
| G3 | Two controls do the same thing: the header burger and the sidebar's own "Hide sidebar" button. | S3 | Both have `aria-label="Hide sidebar"` | **Fixed**: in-sidebar button kept for the mobile drawer only |
| G4 | The quick-preferences gear looked like a sun next to the moon theme button, so users read it as a second theme control. | S3 | Header at 1440 px | **Fixed**: sliders icon, label "Quick preferences" |
| G5 | Account chip cut a long name mid-word without an ellipsis ("Alexandra Montgor"). | S4 | Synthetic long name | **Fixed**: first name with ellipsis, full name in tooltip |
| G6 | On legacy routes (Code Checker, Code Doctor, Mascot Studio, Library, Explorer, Finder, Recent) the top-nav highlight stayed on the previous page, and the sidebar never set `aria-current`. | S3 | Opening Projects then Code Checker showed "Projects" as current | **Fixed** in `route()` |
| G7 | Sidebar had 34 links in five groups, including 9 platform guides and 7 "classic tools" at the same level as core features. My Account was only reachable through the small account block at the bottom. | S2 | Sidebar inventory | **Fixed**: regrouped (Discover, Create, Check & Fix, Workspace, Learn) with My Account; guides and older tools in collapsible groups. All routes kept. |
| G8 | Several sidebar items shared one icon (Sections and Learn; Home and Dashboard; Prompts, Settings and Code Doctor). | S4 | Sidebar | **Fixed**: distinct icons |
| G9 | Boot screen ("codely init --lab … Loading 809 components") runs before first use on each new browser. It is branded but teaches nothing and delays the first task. | S3 | Fresh session screenshot | Open, see remediation R-6 |
| G10 | The floating "Ask AI" button overlaps page content in the bottom-right at 390 px (for example the Code Doctor button row). | S4 | 390 px screenshots | Open |

## Page-by-page

Each row: purpose / target user, what works, what fails or confuses, recommendation, priority, backend need.

### Home (`#home`)
- **Purpose**: explain Codely and start a task. **User**: everyone.
- **Works**: clear headline, search that routes short queries to Components and long ones to AI Studio, live component demo, honest "demo mode" wording for AI, honest pricing ("Free while Codely grows").
- **Fails / confuses**: eight featured cards in a 4-column grid with mostly similar small components (founder asked for nine). Below the fold the page repeats the sidebar as feature cards, a "How it works", an AI section, a framework section and pricing; that is seven sections for a members-only app whose users are already signed in. The framework strip shows Systeme.io, WordPress, Webflow, Shopify and HighLevel logos next to real code formats, which reads as integrations although they are manual guides. There is no "continue where you left off" for returning members.
- **Done**: nine hand-picked featured resources in a 3 x 3 grid, one per page need (`33ae00e`).
- **Recommend**: replace the capability and how-it-works bands with a "Start" row (Build a page, Find a component, Fix my code, Learn the basics) and a "Continue" row fed by real recent projects and recently used components; label platform logos "Manual guide". Priority P1. Backend: none for device-local data.

### Components, Sections, Animations (`#components`, `#sections`, `#animations`)
- **Purpose**: browse the library. Sections and Animations are presets of the same explorer (`platform/library.js`), filtered by `isSection` and `isAnimation` in `core/registry.js`.
- **Works**: fast filtering, URL-saved filters, real sandboxed previews, Tailwind badge only where a Tailwind version exists.
- **Confuses**: "Animations" includes any component whose CSS contains `@keyframes`, so a pricing card with a pulsing badge counts as an animation. The intended distinction (components are interface parts; animations are motion behaviours you apply) is only partly true in the data. Sample content in some cards uses realistic-looking numbers ("9,774+ happy students", "12,500+") that change on reload; users may copy them as if real.
- **Recommend**: tag animation resources explicitly (`kind: "motion"`) in the factory and filter on the tag, not on `@keyframes`; show "Sample data" on cards that display statistics. P2. Backend: registry field (Agent 01 schema owner).

### Templates (`#templates`)
- **Works**: three page templates open in the Playground or download; curated packs group related components.
- **Fails**: three templates is far below what "Templates" promises in the navigation; template thumbnails are tiny and mostly dark. Packs list counts ("13 high-converting elements") with marketing adjectives rather than what is inside.
- **Recommend**: see `CODELY_COMPONENT_EXPANSION_PLAN.md` section "Templates and packs". P2.

### Playground (`#playground`)
- **Works**: HTML/CSS/JS editor with highlighting, undo/redo, device sizes, theme toggle, visual controls, accessibility check, save to project, ZIP export.
- **Confuses**: a visual control is labelled with a raw hex value ("Colour #A78BFA") instead of its role; the controls column, editor and preview compete for width at 1280 px; font control is a short native list. Name "Untitled component" as the page `<h1>` reads like an error.
- **Recommend**: group controls into Colours, Type, Spacing, Shape, Motion; name controls by role; adopt Codex 2's shared font catalog when it lands (no competing catalog here). P2. Backend: none.

### AI Studio (`#ai`)
- **Works**: clearly says "Demo mode · no AI model connected; results are assembled from the Codely library with rule-based tools". Seven modes, isolated preview.
- **Fails**: mode tiles use very large icons and push the actual input below the fold at 1440 x 900; no starter prompts visible before choosing a mode; result hierarchy not reviewed with a live model (**unverified**).
- **Recommend**: input first, modes as a segmented control, 6 starter prompts (including "cursor effect with word-based design"), clear labels on every result: "Generated by model", "From the Codely library", or "Unavailable". P1 design, provider work is Codex 1.

### Accessibility Check (`#a11y`)
- **Works**: real automated checks (`core/a11y.js`) run in a sandboxed preview, ordered by severity.
- **Fails**: the preview is a narrow column (about 160 px wide at 1440 px) next to tall editors; results sit below the fold.
- **Recommend**: preview above or beside results at at least 50 % width; each finding as Problem / Why it matters / Fix / "Needs manual check"; "Copy fix prompt" that bundles findings for a coding assistant. P1.

### Code Checker (`#checker`) and Code Doctor (`#doctor`)
- **Purpose**: Checker lists problems in pasted code; Doctor applies a few automatic repairs and gives tips. Both are rule-based (`app.js`), no AI.
- **Fails (verified by running them)**:
  - **S1** Checker reported "JavaScript syntax error: Evaluating a string as JavaScript violates the Content Security Policy…" for every script, valid or not, because `new Function` is blocked by the app's own CSP. **Fixed**: the blocked case is now reported honestly, with a bracket count and a pointer to the Playground console.
  - **S1** Doctor said "Added max-width:100% to images" but never changed the code. **Fixed**: now a tip that says it was not changed.
  - **S2** Doctor appended missing `}` at the very end of mixed HTML/CSS, after the closing HTML, producing broken output. **Fixed**: only appends for pure CSS/JS; otherwise explains.
  - **S2** The shared highlighter (`hl()`) broke HTML entities and `http://` URLs in displayed code (`<;img src=";http:…`). **Fixed** for every code view that uses it.
  - S3 Inline `<code>` in results split each message into columns. **Fixed**.
  - S3 Editors were small (Doctor's code box about 370 x 100 px at 1440 px) with no visible border; results appeared far below. **Fixed**: two-column workspace, 380 px code editor, sticky results panel, Copy for corrected code, scope statement.
  - S3 The "!important" tip encouraged a bad habit. **Replaced** with specificity advice.
- **Still open**: "Other" issue option with a description field (Codex 2 functional work); default platform is Systeme.io rather than "Any website".
- **Consolidation**: see IA review; recommend one "Code Check & Fix" page with two tabs, both routes kept.

### Brand Kits (`#brand-kits`)
- **Works**: honest empty state, create flow.
- **Fails**: no premade kits, so a beginner starts from a blank form; a legacy `#brand` page with a different, older Brand Kit form still exists in `app.js`.
- **Recommend**: kit library of 8 original presets, sections for Colour, Type, Shape, Shadow, Spacing, Preview and Export; font picker uses Codex 2's catalog; custom font upload only through an approved asset contract. P2. Backend: asset storage for uploads (Agent 01).

### Dashboard (`#dashboard`) and Projects (`#projects`)
- **Works**: real device-local counts with an explicit "On this device" notice; honest empty states.
- **Fails**: five equal tiles each dominated by a 90 px icon with the actual number in small text at the bottom; zero values look broken rather than "not started". Projects copy promises "keep versions" without explaining that versions are browser-local.
- **Recommend**: a single "Continue" card (last project or last component), a small row of counts, quick actions, and onboarding progress based on real events. P2. Backend: account summaries after Project Core freeze (Agent 01).

### Learn (`#learn`)
- **Works**: 12 real lessons with runnable examples.
- **Fails**: no beginner pathway, no FAQ, nothing on Projects, Brand Kits, AI Studio, saving, sync, subscriptions or troubleshooting.
- **Recommend**: three tracks (Start here, Build with Codely, Web basics) plus searchable FAQ. P2.

### Mascot Studio (`#studio`)
- **Works**: ten states (Welcome, Thinking, Coding, Explaining, Pointing, Celebrating, Confused, Sleeping, Waiting, Goodbye), reduced-motion static pose, "Show popup".
- **Confuses**: it is listed as a primary tool but has no user task; it is a brand asset viewer. **Moved** to "More tools".

### Code Library, Explorer, Find My Component (`#library`, `#explore`, `#finder`)
- Three older views over the same recipes as Components, using the older 57-category taxonomy and older styling ("809+ ready-to-paste UI recipes" in Library). See IA review for the comparison. **Moved** to "More tools"; routes unchanged.

### Platform guides (`#platform-*`)
- Nine manual guides. They are labelled as guides on the pages themselves, which is honest. They are not integrations and should not sit at the same level as product features. **Moved** into a collapsible group.

### Account (`#account`) and Admin (`#admin`)
- **Works**: read-only email, one-time name lock clearly explained, password change, sign out; admin create member with access period, search, paging, renew. Sensitive temporary password shown once in a dialog.
- **Fails**: admin console has no explicit status legend; the "Payment" column shows text only. Member search at 360 px is covered by an existing failing browser check (also failing on the baseline). No authentication logic was changed in this audit.

## What is genuinely good

- Honesty: demo mode, device-local data and manual platform guides are labelled. No invented testimonials or user counts in the product chrome.
- Safety: members-only server gate, sandboxed previews with CSP, no secrets in the client.
- Test discipline: 132 unit tests and a broad browser suite.
- The component previews are real and isolated, and export formats are only offered where code exists.

## What is mediocre or broken (summary)

- Broken before this batch: Checker's JS check, Doctor's false fix claim and brace corruption, code highlighting of entities, header search overlap.
- Mediocre: navigation size and duplication, three overlapping browse tools, thin Templates, Dashboard hierarchy, Brand Kits without presets, AI Studio layout, Accessibility Check preview size.
- Not ready for paying customers: all user work lives in one browser; no payment processing; no deployment; AI depends on a key that is not configured.
