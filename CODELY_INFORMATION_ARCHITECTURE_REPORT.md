# Codely information architecture and search report (Workstream 5)

Revision `9cc93dc`. Sidebar inventory taken from the signed-in member DOM (`evidence/data/route-sweep-member-1440.json`). Component IDs and categories are untouched.

## 5.1 Current navigation

Topbar (≥1280 px): Menu · Search (Ctrl K) · Create · Components · Playground · Templates · Learn · Projects · X-Ray · Sound · Account · Theme · **AI Studio**. Floating: **Ask AI**.
Sidebar (about 44 items):
- DISCOVER: Home, Components (2186), Sections, Templates, Animations
- CREATE: Codely Studio, Gradient Maker, Background Maker, Motion Studio, Motion Director, Codely 2050, Design Atlas, Reference Studio, Unified Studio, Workflow Packs
- BUILD: Playground, AI Studio, Accessibility Check, Prompts, Learn
- WORKSPACE: Dashboard, Projects, Collections, Favorites, Brand Kits, Settings
- PLATFORM GUIDES: Systeme.io, HighLevel, WordPress, Wix, Shopify, Webflow, Squarespace, ClickFunnels, Kartra
- CLASSIC: Code Library, Explorer, Find My Component, Mascot Studio, Code Checker, Code Doctor, Recently Used
- Account block, Sign out. The footer adds Pricing and About.

## 5.2 Problems

| Problem | Examples | ID |
|---|---|---|
| Duplicate destinations | Components vs Code Library vs Explorer vs Reference Studio (four ways to browse the same 2,186 items). Codely Studio vs Unified Studio. Motion Studio vs Motion Director | PX-05 |
| Overlapping tools | Accessibility Check, Code Checker, Code Doctor | PX-05 |
| Inconsistent back navigation | Classic pages have their own “← Back” and breadcrumb. Main pages use breadcrumbs only on detail | PX-05 |
| Long flat lists | 9 platform-guide links, 10 Create items | PX-05 |
| Conflicting AI labels | AI Studio / Ask Codely / Ask AI / Codely AI | PX-04 |
| Hidden important tool | Learn lesson 01 (beginners) is not linked from the first-use path | PX-27 |
| Should not exist | Pricing (footer) | PX-01 |
| Label leaves context without saying so | “Implementation brief” opens the Prompts page | P3 (rename to “Build an AI brief →”) |

## 5.3 Proposed structure (no routes deleted; every old hash keeps working)

```
Home
Components            (Sections, Templates, Animations as filters/tabs inside)
Create                (Website & Funnel Creator)
Studio  ▸ Background · Gradient · Motion · 2050 · Design Atlas · Workflow Packs
Playground
AI Studio             (the page)          — floating “Ask Codely” = the chat
Prompts
Learn
Workspace ▸ Dashboard · Projects · Collections · Favorites · Brand Kits
Platform guides       (one page, 9 tabs)
More tools ▸ Accessibility & Code Doctor · Find My Component · Mascot Studio · Recently Used · Classic library
Settings · Account · About
```
Visible top-level items: 15 (plus 3 expandable groups). Merges to evaluate with the founder: Codely Studio + Unified Studio, Motion Studio + Motion Director, Code Checker + Code Doctor (the merged tab already exists from an earlier Claude 02 change; keep one sidebar entry).
Implementation: Codex 02 (`platform/shell.js` navigation). Acceptance: all existing hashes resolve; sidebar ≤ 22 visible rows; e2e navigation suite updated; founder approval.

## 5.4 Component discoverability

- Names are descriptive and mostly unique. Some near-duplicates confuse (“Mobile Bottom Tab Bar”, “Bottom Mobile Tab Bar”, “Bottom Tab Bar Mobile Nav” all in the top 5 for one query). Route a naming review to Claude 01. IDs unchanged.
- Category counts are visible in the filter list. Tags (css-only, responsive-tuned, transition, interactive, hover, gradient, animated) appear under the categories.
- Framework is identifiable through the filter and card badges (Tailwind). Difficulty (Easy/Medium/Advanced) is shown on cards.
- Related components appear at the bottom of the detail page (“Add … to favorites / Quick preview of …”).

## 5.5 Search usability (Codex 02 owns ranking and engine)

| Query | Count shown | Top results | Verdict |
|---|---|---|---|
| pricing section for a SaaS website | 100 (cap) | Highlighted Pricing Card, Three-Tier Pricing Table, Monthly/Yearly Toggle, Comparison Table, Glass Pricing | Good relevance. Count misleading |
| accessible mobile navigation | 19 | Mobile Hamburger Menu, Bottom Mobile Tab Bar… | Good. Near-duplicate names |
| animated hero section | 25 | Glass Hero, Animated Gradient Hero, Typewriter Hero, Aurora Hero, Zoom-Out Hero | Good |
| modern contact form | 6 | Contact Form, One-Page Checkout, **Pricing Slider Calculator, Conversation List Sidebar, Outlined Stroke Text** | Weak (PX-09) |
| appointment booking interface | 1 | Appointment Time Slot Picker | Under-recall (PX-09) |
| minimal portfolio layout | 11 | Portfolio Bento Layout, Split Screen Scroll, Portfolio Bento Grid, **Receipt Confirmation Slip, Printable Invoice** | Mixed |
| login / navbar / button / dark mode toggle / countdown timer / newsletter signup / hamburger menu | 56 / 100 / 100 / 16 / 33 / 71 / 39 | All relevant top 5 | Good |
| zzqxwv | 0 | “No components match” | Add suggestions |

Defects routed to Codex 02: PX-07 (capped count), PX-08 (default sort with query), PX-09 (synonyms/intent).
