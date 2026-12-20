# Codely product experience architecture

Owner: Claude 02 (Product Experience and Beta Readiness Lead). Status: **proposal for founder review**. Production remains **HOLD**.

Evaluated revision: `dbb15f6` (`codex/local-provisional-integration-8080`, the founder review candidate = `9cc93dc` + six shared fixes), served on `127.0.0.1:8080` with a disposable data folder, synthetic member account and demo AI. `origin/main` (`f31e527`) is 111 application commits behind this candidate. It adds only the agent protocol and tooling, so it is not the product a beta tester would see. Method: scripted walkthroughs in headless Chrome at 1440×900 and 390×844 (46 routes, 8 workflows). Scripts and data: `docs/product-experience/beta-readiness/evidence/`. **No human tester has used Codely in this evaluation.**

Companion documents: [User journey matrix](CODELY_USER_JOURNEY_MATRIX.md) · [Onboarding plan](CODELY_ONBOARDING_PLAN.md) · [Workflow readiness register](CODELY_WORKFLOW_READINESS_REGISTER.md) · [Controlled beta plan](CODELY_CONTROLLED_BETA_PLAN.md) · [Beta tester guide](CODELY_BETA_TESTER_GUIDE.md) · [Roadmap](CODELY_PRODUCT_ROADMAP.md). Finding IDs PX-01…PX-28 come from the earlier register (`CODELY_PRODUCT_IMPROVEMENT_REGISTER.md` on `claude/claude02-product-experience` `0c1d0da`). PX-29 onwards are new in this review.

## 1. What Codely is, in one sentence

> Codely is a members-only workspace where you find an original UI component or page kit, make it yours, check it, and export working code for your site builder, framework or AI coding agent.

Every module should be explainable as a step in that sentence: **Find → Make it yours → Check → Export / hand off**. A module that can't be explained that way is a candidate for "More tools" or removal from the navigation (never from the codebase).

## 2. Module inventory (what actually ships at `dbb15f6`)

| Module (label users see) | Route | What it really does today | Real state | Step |
|---|---|---|---|---|
| Components (also Sections, Animations) | `#components`, `#sections`, `#animations` | Search and filter 2,186 components in 57 categories. Sections and Animations are pre-filtered views of the same gallery | Works. Count capped at "100 matching" (PX-07), sort stays Featured with a query (PX-08) | Find |
| Component detail | `#component/<slug>` | Live preview (6 sizes, 3 backgrounds), variants, Customize, 6 code formats, Copy, ZIP, a11y check, paste guide | Works. Copy ignores customization (PX-02). "Free" badge (PX-01) | Make it yours, Check, Export |
| Templates | `#templates` | 3 full-page templates (open in Playground or download) and 8 curated funnel packs | Works. Overlaps Create for "build a page" | Find |
| Create ("What are you creating?") | `#create`, `#creator/<id>` | 5 multi-page kits (3 websites, 2 funnels). Section editor, design systems, responsive preview, history, compiled ZIP | Works end to end. Gaps PX-29…PX-33 | Make it yours, Export |
| Playground | `#playground` | Free-form HTML/CSS/JS editor with preview, versions and ZIP | Works | Make it yours |
| AI Studio (page titled "Ask Codely") | `#ai` | 7 modes (Generate, Remix, Repair, Explain, Convert, Brand, Page). In demo mode it picks the closest library component | Works in demo mode, disclosed. Icons oversized (PX-23, fix pending) | Find, Make it yours |
| Floating chat ("Ask AI" button, "Codely AI" panel) | every page | Local rule-based helper | Answers are generic and partly outdated (PX-03, PX-34) | Help |
| Prompts | `#prompts` | Fill-in prompt library for external AI tools. "Implementation brief" on a component opens one of these | Works | Export / hand off |
| Accessibility check, Code Checker, Code Doctor | `#a11y`, `#checker`, `#doctor` | Three separate code-checking pages | Work. Three names for one job | Check |
| Codely Studio (landing) and Unified Studio (landing) | `#create/studio`, `#create/unified` | Two different landing pages for the same creative tools | Duplicate | — |
| Gradient Maker, Background Maker | `#create/gradient`, `#create/background` | Visual generators with code and image export | Work | Make it yours |
| Motion Studio, Motion Director | `#create/motion`, `#create/director` | Presets and timeline; motion "personality" profiles | Work. One concept split in two. Generic "Page loaded" announcement (PX-20) | Make it yours |
| Codely 2050 | `#create/2050` | 36 experience blueprints in 10 universes. Customize framework, layout and palette, then **Compile prompt** or Export | **All 36 are "Prompt only"**. No live demo in this line (PX-35) | Hand off |
| Design Atlas | `#create/atlas` | Token builder: palette, type, spacing, radius, shadow, contrast, export tokens | Works. Overlaps Brand Kits. Name suggests an inspiration library | Make it yours |
| Reference Studio | `#create/reference` | Another component browser (2,186 items by category) | Duplicate of Components | Find |
| Workflow Packs | `#create/packs` | Starter kits of tokens, gradients, motion and backgrounds to import into the vault | Works. Weak link to Create and Components | Make it yours |
| Mascot Studio | `#studio` | Mascot animation states | Internal/brand tool | — |
| Classic: Code Library, Explorer, Find My Component, Recently Used | `#library`, `#explore`, `#finder`, `#recent` | Older browsers of the same library, older visual language | Duplicates (Find My Component's 5-question wizard is the only unique idea) | Find |
| Workspace: Dashboard, Projects, Collections, Favorites, Brand Kits, Settings | `#dashboard` … | Device-local workspace, JSON export in Settings | Works. **Projects ≠ Create projects** (PX-29) | Organize |
| Platform guides (9) | `#platform-*` | Paste instructions per builder | Work. 9 sidebar links | Export |
| Learn | `#learn` | 11 short lessons. Lesson 01 is "Paste a component into any page builder" | Works. Not linked from first use (PX-27) | Help |
| Pricing | `#pricing` | "Free while Codely grows", Free/Pro/Team | **Contradicts the founder rule** (PX-01) | — |
| About | `#about` | Brand story, ecosystem, audiences | Works | — |

### Names in the brief that are not separate modules in the product

| Name | Reality at `dbb15f6` | Recommendation |
|---|---|---|
| Codely Funnels | The "Funnels" filter inside Create (2 kits) plus 8 funnel packs in Templates | Keep as a filter of Create. Don't add a separate "Funnels" destination |
| Codely Builder | That is Create. The word "Builder" does not appear in the UI | Use **Create** everywhere. Retire "Builder" in docs |
| Codely Remix | One mode inside AI Studio | Keep as a mode, not a product name |
| Codely Vibe | No module. "Vibe coders" appear only as an audience on About | Serve them through Export / hand off (Prompts, briefs, ZIP README). No new module |
| Component Factory | Repository tooling (`tools/component-factory.js`). About says it is not a hosted service | Keep internal. Never surface in member navigation |
| Codely Blueprint, Agent Packs, MCP, client workspace | Not in the UI. `core/client-workspace.js` has no screen | Don't promise in beta copy (PX-28) |

## 3. Problems this architecture must solve

1. **Five ways to browse the same 2,186 items**: Components, Code Library, Explorer, Reference Studio and Find My Component. Sections and Animations are filters, which is fine.
2. **Two project systems that don't know about each other (PX-29, new, P1)**. A site built in Create is "Saved on this device" but never appears in Projects or the Dashboard. A project made from "Add to project" never appears in Create's "Open account project". Dashboard copy tries to explain this with "Creator account copies… are not included in these workspace totals", which only makes sense if you know the internals.
3. **Two landing pages for creative tools**: Codely Studio and Unified Studio list the same tools with different copy.
4. **Three checkers**: Accessibility check, Code Checker, Code Doctor.
5. **Two token systems**: Brand Kits (workspace) and Design Atlas (Create). Both store colours, fonts and radius and both export tokens.
6. **Five AI names for two surfaces** (PX-04): topbar "AI Studio" opens a page headed "Ask Codely". The floating "Ask AI" opens "Codely AI". The detail page says "Ask Codely to modify".
7. **Features without a journey**: Codely 2050 ends in a prompt, but nothing connects it to Prompts or to an AI-agent hand-off guide. Workflow Packs and Design Atlas export tokens, but nothing says "use this in Create" or "apply to my components".
8. **44 sidebar items** in 6 groups at 1440 px (PX-05). A beginner sees "Classic", "Unified Studio", "Reference Studio" and "Motion Director" before they've copied anything.
9. **Trust contradiction**: Pricing page, homepage "Free while Codely grows · See plans", and a lime "Free" badge on every component, while the product is subscription-only (PX-01).

## 4. Target architecture (no capability removed, no route deleted)

Four jobs, one name each, plus workspace and help.

```
FIND        Components   (tabs/filters: All · Sections · Animations · Templates)
            └ "Help me choose" (Find My Component wizard, moved inside Components)
MAKE        Create       (website & funnel kits → editor → compiled export)
            Playground   (free-form code)
            Studio       (one landing: Gradient · Background · Motion [Studio + Director as tabs]
                          · Design tokens [Atlas] · Packs · 2050 Blueprints)
CHECK       Code check   (one page, tabs: Accessibility · Code Doctor [Checker merged])
AI          AI Studio    (the page: 7 modes)     Ask Codely (the floating chat)
HAND OFF    Prompts & briefs · Platform guides (one page, 9 tabs) · Learn
WORKSPACE   Dashboard · Projects (ALL projects: component projects + Create sites) ·
            Collections · Favorites · Brand kits · Settings
More tools  Classic library · Explorer · Recently used · Reference Studio · Mascot Studio
About · Account     (Pricing route redirects to Account, per founder rule)
```

Visible sidebar items: 17 plus "More tools" (down from 44). Every existing hash keeps working: retired destinations become redirects, tabs or entries under More tools.

### Consolidation decisions

| Merge | Keep | How (no capability lost) | Owner | Founder decision? |
|---|---|---|---|---|
| Codely Studio + Unified Studio | **Studio** | One landing. `#create/unified` redirects to `#create/studio`. Keep "My designs" (vault) from Unified | Codex 02 | Yes |
| Motion Studio + Motion Director | **Motion** with tabs "Presets & timeline" and "Personality profiles" | Two tabs, one sidebar entry | Codex 02 | Yes |
| Accessibility check + Code Checker + Code Doctor | **Code check** | Tabs. The Checker/Doctor merge already exists as a patch (`0001-feat-merge-Code-Checker-and-Code-Doctor-into-one-tab.patch`) | Codex 02 | No (naming) |
| Brand Kits + Design Atlas | **Brand kits** as the single source; Atlas becomes the kit *editor* ("Design tokens") | Atlas "Save" writes a brand kit. Existing vault items stay readable | Codex 02 + Codex 01 (storage) | Yes |
| Projects + Create projects | **Projects** lists both, with a "Site" or "Component set" type chip | Read-only listing first (P1). Shared storage later (P2) | Codex 02 | No |
| Code Library, Explorer, Reference Studio, Recently Used | **Components** (Recently used becomes a sort/filter) | Move under More tools in beta; redirect after beta | Codex 02 | Yes (Classic is a brand memory) |
| 9 platform links | **Platform guides** page with tabs | `#platform-<x>` opens the right tab | Codex 02 | No |
| Ask AI / Codely AI / Ask Codely / AI Studio | **AI Studio** (page) and **Ask Codely** (chat) | Copy only (PX-04) | Claude 02 spec → Codex 02 | No |

### Naming rules

- One user-facing name per surface. Internal names (canonical compiler, vault, blueprint, Smart Block, account copy) never appear in UI copy without a plain explanation.
- A label says what happens: "Implementation brief" → **"Brief for an AI coding tool"**. "Create account copy" → **"Save a copy to my account"**. "Compile prompt" (2050) → **"Get build prompt"**.
- "Design Atlas" should be **"Design tokens"** in the navigation. The name "Atlas" implies the inspiration library from the master spec, which doesn't exist yet.
- "Codely 2050" stays as a brand name, with the sub-line "Experimental site blueprints for AI coding agents" until live demos ship.

## 5. How modules connect (the hand-offs that must exist)

| From | To | Today | Needed |
|---|---|---|---|
| Component detail | Project | ✔ Add to project | — |
| Component detail | Create site | ✘ | "Insert into a Create page" (P2) |
| Create site | Projects / Dashboard | ✘ (PX-29) | Listed in Projects (P1) |
| Brand kit | Component variant | ✔ | — |
| Brand kit | Create site | ✘ Create uses its own design systems | "Use my brand kit" in Create's design system select (P2) |
| Design Atlas / Workflow Pack | Brand kit or Create | ✘ | "Save as brand kit" (P2) |
| Codely 2050 blueprint | AI coding agent | ✔ Compile prompt, Export | A one-paragraph "how to use this prompt" plus a link to Prompts (P1 copy) |
| AI Studio result | Project / Playground / ZIP | ✔ | — |
| Any page | Ask Codely chat with context | ✘ (PX-03, PX-34) | Context-aware local answers (P1) |
| Templates | Create | ✘ Templates open in Playground | Point "build a full page" users to Create (P2 copy) |

## 6. Acceptance for this architecture

- Founder approves the target navigation and the four "Founder decision" rows.
- Codex 02 implements behind the existing routes. Every legacy hash resolves (test list = `evidence/data/nav-dbb15f6.json`).
- Codex 03 verifies: sidebar ≤ 18 visible items at 1440, all 46 swept routes resolve, e2e navigation suite updated, no capability missing from the inventory above.
