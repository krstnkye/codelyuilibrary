# Codely proposed 17-item navigation structure

Owner: Claude 02 (Product Experience and Beta Readiness Lead). Status: **proposal for founder review**. Production remains **HOLD**.

This document maps every existing route and capability into a 17-item sidebar. No route is deleted. No capability is removed. Retired destinations become redirects, tabs or entries under "More tools".

Companion: [Navigation decisions](CODELY_NAVIGATION_DECISIONS.md) · [Product experience architecture](CODELY_PRODUCT_EXPERIENCE_ARCHITECTURE.md) §4.

## Proposed sidebar (17 items + More tools)

```
 ┌─ FIND ──────────────────────────────────────────────┐
 │  1. Components  (tabs: All · Sections · Animations  │
 │                  · Templates · "Help me choose")     │
 │  2. Prompts                                         │
 ├─ MAKE ──────────────────────────────────────────────┤
 │  3. Create      (website & funnel kits → editor)    │
 │  4. Playground  (free-form code)                    │
 │  5. Studio      (landing: 6 tools below)            │
 │     ├ Gradient Maker                                │
 │     ├ Background Maker                              │
 │     ├ Motion (tabs: Presets · Profiles)             │
 │     ├ Codely 2050                                   │
 │     ├ Design tokens (was Design Atlas)              │
 │     └ Packs                                         │
 ├─ CHECK ─────────────────────────────────────────────┤
 │  6. Code check  (tabs: Accessibility · Code Doctor) │
 ├─ AI ────────────────────────────────────────────────┤
 │  7. AI Studio   (7 modes)                           │
 ├─ HAND OFF ──────────────────────────────────────────┤
 │  8. Platform guides (tabs: 9 builders)              │
 │  9. Learn                                           │
 ├─ WORKSPACE ─────────────────────────────────────────┤
 │ 10. Dashboard                                       │
 │ 11. Projects    (component sets + Create sites)     │
 │ 12. Collections                                     │
 │ 13. Favorites                                       │
 │ 14. Brand kits                                      │
 │ 15. Settings                                        │
 ├─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ──┤
 │ 16. About                                           │
 │ 17. Account                                         │
 ├─ MORE TOOLS (disclosure) ───────────────────────────┤
 │     Code Library                                    │
 │     Explorer                                        │
 │     Find My Component                               │
 │     Recently Used                                   │
 │     Reference Studio                                │
 │     Mascot Studio                                   │
 └─────────────────────────────────────────────────────┘
 Floating: Ask Codely (FAB chat on every page)
```

**Count: 17 primary items** (down from 44) plus the More tools disclosure and the floating chat. Every existing hash keeps working.

## Complete route mapping (46 routes → 17 items)

Every route discovered in the `dbb15f6` navigation sweep is listed below, with its destination in the new structure.

| # | Current sidebar label | Current route | New destination | Change type |
|---|---|---|---|---|
| 1 | codely_ UI LIBRARY (logo) | `#home` | Home (not in sidebar; topbar logo) | No change |
| 2 | Home | `#home` | Home (topbar) | Removed from sidebar |
| 3 | Components 2186 | `#components` | **1. Components** (All tab) | No change |
| 4 | Sections | `#sections` | **1. Components** (Sections tab) | Becomes tab |
| 5 | Templates | `#templates` | **1. Components** (Templates tab) | Becomes tab |
| 6 | Animations | `#animations` | **1. Components** (Animations tab) | Becomes tab |
| 7 | Codely Studio | `#create/studio` | **5. Studio** | Rename (drop "Codely") |
| 8 | Gradient Maker | `#create/gradient` | Studio → Gradient Maker | Sub-item of Studio |
| 9 | Background Maker | `#create/background` | Studio → Background Maker | Sub-item of Studio |
| 10 | Motion Studio | `#create/motion` | Studio → **Motion** (Presets tab) | Merge + rename |
| 11 | Motion Director | `#create/director` | Studio → **Motion** (Profiles tab) | Merge (redirect) |
| 12 | Codely 2050 | `#create/2050` | Studio → Codely 2050 | Sub-item of Studio |
| 13 | Design Atlas | `#create/atlas` | **14. Brand kits** (edit view) | Merge + rename to "Design tokens" |
| 14 | Reference Studio | `#create/reference` | More tools → Reference Studio | Moved |
| 15 | Unified Studio | `#create/unified` | Redirect → `#create/studio` | Removed (redirect) |
| 16 | Workflow Packs | `#create/packs` | Studio → Packs | Sub-item of Studio |
| 17 | Playground | `#playground` | **4. Playground** | No change |
| 18 | AI Studio | `#ai` | **7. AI Studio** | No change |
| 19 | Accessibility Check | `#a11y` | **6. Code check** (Accessibility tab) | Merge |
| 20 | Prompts | `#prompts` | **2. Prompts** | No change |
| 21 | Learn | `#learn` | **9. Learn** | No change |
| 22 | Dashboard | `#dashboard` | **10. Dashboard** | No change |
| 23 | Projects | `#projects` | **11. Projects** | Enhanced (adds Create sites) |
| 24 | Collections | `#collections` | **12. Collections** | No change |
| 25 | Favorites | `#favorites` | **13. Favorites** | No change |
| 26 | Brand Kits | `#brand-kits` | **14. Brand kits** | Enhanced (adds token editor) |
| 27 | Settings | `#settings` | **15. Settings** | No change |
| 28 | Systeme.io | `#platform-systeme` | **8. Platform guides** (Systeme.io tab) | Becomes tab |
| 29 | HighLevel | `#platform-highlevel` | **8. Platform guides** (HighLevel tab) | Becomes tab |
| 30 | WordPress | `#platform-wordpress` | **8. Platform guides** (WordPress tab) | Becomes tab |
| 31 | Wix | `#platform-wix` | **8. Platform guides** (Wix tab) | Becomes tab |
| 32 | Shopify | `#platform-shopify` | **8. Platform guides** (Shopify tab) | Becomes tab |
| 33 | Webflow | `#platform-webflow` | **8. Platform guides** (Webflow tab) | Becomes tab |
| 34 | Squarespace | `#platform-squarespace` | **8. Platform guides** (Squarespace tab) | Becomes tab |
| 35 | ClickFunnels | `#platform-clickfunnels` | **8. Platform guides** (ClickFunnels tab) | Becomes tab |
| 36 | Kartra | `#platform-kartra` | **8. Platform guides** (Kartra tab) | Becomes tab |
| 37 | Code Library | `#library` | More tools → Code Library | Moved |
| 38 | Explorer | `#explore` | More tools → Explorer | Moved |
| 39 | Find My Component | `#finder` | More tools → Find My Component (wizard also in Components) | Moved (wizard promoted) |
| 40 | Mascot Studio | `#studio` | More tools → Mascot Studio | Moved |
| 41 | Code Checker | `#checker` | **6. Code check** (merged into Code Doctor tab) | Merge |
| 42 | Code Doctor | `#doctor` | **6. Code check** (Code Doctor tab) | Merge |
| 43 | Recently Used | `#recent` | More tools → Recently Used (also a filter in Components) | Moved (filter promoted) |
| 44 | Account | `#account` | **17. Account** | No change |
| 45 | Create | `#create` | **3. Create** | No change |
| 46 | Pricing | `#pricing` | Redirect → `#account` (per founder rule PX-01) | Redirect |

### Additional routes (not in sidebar, accessed via in-app links)

| Route pattern | Access method | New structure |
|---|---|---|
| `#component/<slug>` | Click a component card | No change |
| `#creator/<id>` | Click a Create project | No change |
| `#learn/<slug>` | Click a Learn lesson | No change |
| `#about` | Footer link | **16. About** (stays in sidebar) |

## Redirect table

These routes change their primary sidebar entry but keep working via redirects:

| Old route | Redirects to | Reason |
|---|---|---|
| `#create/unified` | `#create/studio` | Unified Studio merged into Studio |
| `#create/director` | `#create/motion?tab=profiles` | Motion Director merged into Motion |
| `#create/atlas` | `#brand-kits?edit=new` | Design Atlas merged into Brand kits |
| `#pricing` | `#account` | Founder rule: no pricing page |
| `#checker` | `#code-check?tab=doctor` | Code Checker merged into Code check |
| `#a11y` | `#code-check?tab=a11y` | Accessibility check merged into Code check |
| `#doctor` | `#code-check?tab=doctor` | Code Doctor merged into Code check |

## Changes by type

| Change type | Count | Items |
|---|---|---|
| No change | 14 | Home, Playground, AI Studio, Prompts, Learn, Dashboard, Projects, Collections, Favorites, Settings, About, Account, Create, component/creator/learn detail routes |
| Becomes tab | 14 | Sections, Templates, Animations, 9 platform guides, Accessibility Check, Code Doctor |
| Merge + redirect | 4 | Unified Studio, Motion Director, Design Atlas, Code Checker |
| Moved to More tools | 5 | Code Library, Explorer, Find My Component, Recently Used, Reference Studio |
| Moved to More tools (internal) | 1 | Mascot Studio |
| Enhanced | 2 | Projects (adds Create sites), Brand kits (adds token editor) |
| Redirect only | 1 | Pricing → Account |
| Rename | 2 | "Codely Studio" → "Studio", "Design Atlas" → "Design tokens" |
| New (sub-items, not sidebar) | 6 | Studio sub-items accessible from Studio landing |

## Implementation notes for Codex 02

1. **Sidebar rendering**: Replace the current flat list with grouped sections (Find, Make, Check, AI, Hand off, Workspace) and a collapsible More tools disclosure.
2. **Tab routing**: For merged items (Components tabs, Platform guides tabs, Code check tabs), use a `?tab=` query parameter that opens the correct tab. Each old hash route should redirect to the equivalent tab URL.
3. **Studio landing**: The existing Codely Studio card grid is the foundation. Add the "My designs" vault browser from Unified Studio as a tab or section.
4. **No code deletion**: Every view's JavaScript and HTML stays in the codebase. Only the sidebar linkage changes.
5. **Transition notice**: For the first session after the change, show a one-time toast: "We've tidied the sidebar. Everything you used is still here." with a "Learn more" link to a changelog.
