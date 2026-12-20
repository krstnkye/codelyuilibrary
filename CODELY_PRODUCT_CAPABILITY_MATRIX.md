# Codely product capability matrix (Claude 02, Workstream 0)

Revision: `9cc93dc39f4a90b2b9398845d816ee56ddb7eea2`. The classification combines direct heuristic observation in this session (✔ = seen working by Claude 02) with existing evidence in `CODELY_FEATURE_MATRIX.md`, `CODELY_UNIFIED_RELEASE_ACCEPTANCE_9cc93dc.md` (Codex 03, branch `qa/agent03-unified-acceptance-9cc93dc` c373fc7) and `CODELY_BETA_TECHNICAL_READINESS.md` (9fd5397). Planned items are never counted as available.

Classes: **IV** implemented and validated · **IP** implemented, partially validated · **IU** implemented with usability concerns · **PL** planned · **BL** blocked · **UN** unavailable (no user-facing implementation).

| Module / feature | Class | Entry point | What actually works (evidence) | Gaps / register IDs |
|---|---|---|---|---|
| Codely UI: component library (2,186 IDs / 57 categories) | IU | Home, topbar Components, sidebar | ✔ Gallery, category filter, tags, framework/level filters, sort, grid/list. `npm run check` 2,186/57 | PX-07, PX-08, PX-09 (search). 937 undocumented-selector warnings (DEF-003) |
| Component detail and live preview | IU | Card click | ✔ Breadcrumb, description, tags, 7 viewport sizes, Dark/Light/Navy preview, reload, enlarged preview (focus trapped, Esc) | PX-14 (mobile actions), PX-01 (Free badge). Canonical-ID routes for 3 IDs FAIL (Codex 03) |
| Customization (colours, font, spacing, radius, border, shadow, motion) | IU | Detail › Customize | ✔ Accent change reaches preview, CSS, clipboard (style.css) and 5 of 6 export formats. Reset restores the exact original code | PX-02, PX-10, PX-11, PX-12, PX-26 |
| Copy / file download / ZIP (HTML, React, TSX, Next.js, Tailwind, Systeme.io) | IU | Detail › code panel | ✔ Copy toast, `index.html` download, ZIP with README, per-format install notes | PX-02 copy targets one file only. PX-11 Tailwind not customized |
| Platform paste guides (9 platforms) | IP | Sidebar › Platform guides, detail “Platform paste guide” | Guides open with an honest note (“Selecting a target does not connect or publish”) | PX-05 (9 sidebar links) |
| Find My Component / Explorer / Code Library / Recently Used (“Classic”) | IU | Sidebar › Classic | Pages load. They duplicate Components with an older UI | PX-05 |
| Ask Codely chat (floating “Ask AI”) | IU | FAB on every page | ✔ Opens, suggested chips, local helper answers, status “Local helper · no AI connected” | PX-03, PX-04, PX-25. Light-theme label fixed (PX-22) |
| AI Studio (Generate, Remix, Repair, Explain, Convert, Brand, Page) | IP | Topbar AI Studio, detail “Ask Codely to modify” | ✔ Demo mode clearly disclosed. Generate returns the closest library match with source, compatibility, preview, Save to project, Copy, ZIP and accessibility check. History saved | Live provider not evaluated (DEF-009). PX-04 naming. PX-23 icons fixed |
| Codely Prompts / Implementation brief | IP | Sidebar Prompts, detail “Implementation brief” | The brief opens a prompt pre-filled with the component (`#prompts/ui-component-from-brief?component=…`) | Label/route mismatch: “Implementation brief” leaves the detail page for Prompts without saying so (P3, in IA report) |
| Playground | IV | Topbar, detail “Open in Playground” | Editor, undo/redo, reset, copy all, ZIP, save to project, viewport sizes. Maintained e2e passes | Data is browser-local (disclosed) |
| Website & Funnel Creator (“Create”) | IP | Topbar Create | Kits (Signal/SaaS, Atelier, Architecture… websites and funnels), edit, responsive preview, local save/reopen, package download (feature matrix + e2e) | Hosted form submissions not implemented (disclosed) |
| Projects / Collections / Favorites / Dashboard | IP | Topbar Projects, sidebar Workspace | ✔ Empty states with clear next actions and an honest “on this device” note | Cross-device sync not active (DEF-008/012). PX-23 dashboard icons fixed |
| Brand Kits / Design Systems | IP | Sidebar Brand Kits, Design Atlas | Brand kit → variant on every component page (“Set an active brand kit…”). Token export | PX-18 (Atlas visual) |
| Codely Studio: Background Maker, Gradient Maker | IP | Sidebar Create | Canvas, aspect ratios, previews with content presets, export | Small (<24 px) controls on Gradient Maker (2 found) |
| Motion Studio / Motion Director | IP | Sidebar Create | Presets, timeline, profiles, export | Duplicate concept (PX-05). Generic “Page loaded” announcement (PX-20) |
| Codely 2050 | IU | Sidebar Create | Universes and experience list | PX-19 blank rows |
| Reference Studio | IU | Sidebar Create | Category browser of the library | PX-18. Purpose overlaps Components |
| Unified Studio | IP | Sidebar Create | “All creative tools. One workspace.” | Overlaps Codely Studio (PX-05) |
| Workflow Packs | IP | Sidebar Create | 8+ starter kits (tokens, gradients, motion) with Import to vault / Open in Atlas / Export CSS | Name sits close to “Agent Packs” (unavailable). Keep the distinction explicit |
| Accessibility Check / Code Checker / Code Doctor | IP | Sidebar Build + Classic | Deterministic checks and fixes (feature matrix) | Three entry points for related jobs (PX-05) |
| Mascot Studio | IV | Sidebar Classic | Directional states, reduced motion respected (feature matrix) | Belongs under More tools |
| Learn | IV | Topbar Learn | 12 short lessons, Beginner/Intermediate/Advanced filter | Not linked from the first-use path (PX-27) |
| Account / sign-in / sign-out | IP | Account chip, sidebar | ✔ Sign-in errors are clear (“Incorrect email or password…”). Admin lands on `#home`. Durable sign-out accepted in isolation (Codex 03) | Retry-race DEF-013 (Codex) |
| Admin console | IU | Account menu / account page “Admin console” (deliberate) | ✔ Create paid member, access requests, accounts table, search, paging | PX-16 mobile overflow |
| Pricing page | IU (should not exist) | Footer, account footer | Live, with Free/Pro/Team | PX-01 |
| About / founder story | IV (copy pending founder) | Footer About | ✔ Kristine Danan · Socials by Tine, letter, mission, ecosystem with honest status labels | Licence/claims in pricing FAQ (PX-01) |
| Agent Packs (complete) | UN (backend foundation only) | — | Labelled “In development” on About | Do not advertise |
| Professional Client Mode / agency workspace | UN (backend foundation only) | — | `core/client-workspace.js` not loaded by any UI | PX-28 |
| Project Brain, Time Machine UI | UN (engine only) | — | Feature matrix: “UI pending” | — |
| Knowledge Core | IP (internal) | AI grounding only | 2,419 resources, 0 errors (`npm run check`) | No user-facing module. Don’t present it as one |
| Blueprint / canonical project export | IP | Creator export | Feature matrix: validated standalone/Blueprint ZIP | Not reachable from component pages |
| Codely Builder | UN as a separate module | — | Its job is covered by Create (Website & Funnel Creator) | Don’t use the name in UI |
| Codely Funnels | IP (inside Create) | Create › Funnels | Funnel kits, 3-page validation/export | No hosted submissions (disclosed) |
| Codely OS, Codely Vibe | UN | — | No routes. “Vibe coders” appear only as an audience on About | PL |
| Component Factory | IV (developer tooling only) | CLI (`npm run components:*`) | About correctly says it is not a hosted service | — |
| Audio (optional UI sound) | IP | Settings | Off by default, needs explicit action. **Founder listening approval not given**. Audio candidate `61dc651` not integrated | Founder acceptance open |
| Cross-device sync / PostgreSQL | BL | — | Not active in candidate (DEF-008) | Codex 01 |
| Hosted AI provider | BL | — | Needs an owner-configured key (DEF-009) | Codex 01 + 03 |
| 30-day beta | PL | — | Prep branch `codex/beta-30-day-extension-prep` 75b6eff, not accepted. Frozen beta `adbbfdc` keeps the 7-day cap | Founder authorization |
