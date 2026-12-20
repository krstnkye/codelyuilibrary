# Codely workflow readiness register

Revision evaluated: `dbb15f6` on `127.0.0.1:8080`, disposable data, synthetic member, demo AI. Evidence: `docs/product-experience/beta-readiness/evidence/` (screenshots, `data/route-sweep-dbb15f6.json`, replay scripts). Evidence type for every row: **automated walkthrough by Claude 02** (a scripted browser that clicks the real UI) plus heuristic judgement. No human testers.

Readiness key: **Ready** (complete and understandable) · **Ready with gaps** (completes, but with known friction) · **Partial** (part of the journey is missing or manual) · **Not supported**.

## 1. Workflow summary

| # | Workflow | Readiness | Observed path | Breaks / missing connections |
|---|---|---|---|---|
| W1 | Build a professional website | **Ready with gaps** | Create › Signal/SaaS › 3 fields › editor (3 pages, 7 sections, design system, gradient, motion, 6 sizes) › Export › quality review (0 errors) › ZIP with 3 pages, assets, tokens, DESIGN.md | PX-30 objective shown as hero text · PX-33 no README · PX-29 not in Projects · PX-37 390 px toolbar clipped |
| W2 | Create a SaaS dashboard | **Partial** | Search "dashboard for a SaaS app" (100 capped results, Dashboards category) › Add to project ×2 › Project › Export ZIP (each item in html, react, next) | No dashboard kit in Create. Project export is separate components, not an assembled app shell. AI Studio "Page" mode not evaluated |
| W3 | Build a funnel or landing page | **Ready with gaps** | Create › Funnels › Lead inquiry or Product launch › 3 steps with progress, "Form integration not connected" warning › compiled ZIP with `funnel-specification.json`. Alternative: Templates › page template › Playground | Two parallel paths with no guidance. PX-30, PX-31, PX-32 |
| W4 | Customize and export components | **Ready with gaps** | Detail › Customize accent › Copy (toast "index.html copied") › Download ZIP (6 formats + README) | **PX-02** Copy loses customization (clipboard had no `#ff3366`) · PX-11 Tailwind not customized (5 of 6 formats changed) · PX-10 raw-hex labels |
| W5 | Use Codely with external AI coding agents | **Ready with gaps** | Implementation brief › Prompts "Build one UI component from a short brief" pre-filled with the component › copy. ZIP README. Create package (`project.json`, `blueprint.json`, `DESIGN.md`). 2050 › Compile prompt | Brief prompt builds a new component instead of integrating the chosen one (PX-40). No "use with your agent" guide. Chat can't help (PX-34) |
| W6 | Continue an existing project | **Ready with gaps** (same browser) / **Not supported** (other device) | Dashboard "Pick up where you left off" lists component projects. Create "Open account project". Settings › Export workspace (.json) | Create sites are not on the Dashboard (PX-29). No cross-device sync (DEF-008/012). Import path for the JSON not evaluated |
| W7 | Deliver professional client work | **Partial** | Brand kit › component variants. Project › Rename, Share (read-only link carrying the code), Export ZIP. Create ZIP for a full site | No client grouping. Brand kits don't reach Create. No client preview link for Create sites. Client workspace not in the UI (PX-28) |
| W8 | Immersive and experimental sites (Codely 2050) | **Partial** | 2050 › universe › experience (e.g. Aether) › customize framework, styling, nav, hero, footer, palette, site name › Compile prompt / Export / Save to vault | All 36 experiences are "Prompt only": no live preview of the experience (PX-35). Page lacks a heading (empty h1) and announces "Page loaded" (PX-20) |

## 2. New findings in this review (PX-29 onwards)

Priorities use the roadmap scale: **P0** beta blocker · **P1** essential beta improvement · **P2** post-beta · **P3** long-term.

| ID | Pri | Workflow | Observed at `dbb15f6` | Expected | Proposed fix | Owner | Evidence |
|---|---|---|---|---|---|---|---|
| PX-29 | P1 | W1, W6, W7 | A Create site saved with **Save** ("Saved on this device") never appears in Projects or the Dashboard. Projects made with "Add to project" never appear in Create. Dashboard copy: "Creator account copies are saved only when you explicitly choose that action; they are not included in these workspace totals" | One list of everything I'm building | List Create sites in Projects and Dashboard with a "Site" chip that opens `#creator/<id>`. Rewrite the Dashboard note in plain words | Codex 02 | `06-project-detail-1440.png`, `scripts/w-ws3.js` |
| PX-30 | P1 | W1, W3 | The Create intake field "Primary objective" ("Get demo bookings", "Collect waitlist signups") is placed verbatim into the hero **supporting text** visitors see | Objective is planning data. Visitors see written copy | Use the objective only for section choices and DESIGN.md, or rename the field "Hero supporting line" with an example | Codex 02 (creator) | `03-create-editor-1440.png` |
| PX-31 | P2 | W3 | Funnel kit "Field Notes": the editor shows design system **"Modern SaaS"** while the preview and exported `DESIGN.md` use **Organic** | Select shows the active system | Initialise the select from the kit's design system | Codex 02 | `05-create-recovered-banner-design-system-1440.png`, `pkg/DESIGN.md` |
| PX-32 | P2 | W3 | Seconds after creating a project, switching to Professional and opening Export showed **"Unsaved work recovered from this browser · Discard recovered changes"** | Recovery banner only after a real interrupted session | Check the recovery trigger. Seen once in a scripted run, so Codex 03 should reproduce it before fixing | Codex 02 → Codex 03 reproduce | same screenshot |
| PX-33 | P1 | W1, W3, W5 | Create ZIP has `index.html`, page folders, `assets/`, `project.json`, `blueprint.json`, `design-tokens.*`, `DESIGN.md`, `DEPENDENCIES.md`, but **no README**. Component ZIPs have one | A README: how to preview, publish (static host, builder) and hand to an AI agent | Generate `README.md` in the compiler: open `index.html`, upload the folder to any static host, paste per page into builders (link to guides), "give this folder to your AI coding tool" | Codex 02 (compiler) · copy Claude 02 | `scripts/w-create3.js` |
| PX-34 | P1 | All | Asked on a component page "How do I put this pricing card on my WordPress site?", the chat replied: "Browse the **Code Library**… Click **"Use"** on any recipe… in the **drawer**…". These are Classic UI steps that don't exist on the current page | Current-page steps: Download ZIP or Copy, then the WordPress paste guide | Update the local helper's paste/how-to answers to the current UI and link the platform guide. Part of PX-03 | Codex 02 (AI) · copy Claude 02 | `07-ask-chat-generic-answer-1440.png` |
| PX-35 | P1 (copy) / P3 (demos) | W8 | Every 2050 experience is labelled "Prompt only". The section promises "immersive experience blueprints" but there is no way to see one running | Honest framing now, live demos later | Sub-line: "Experimental site blueprints for AI coding agents. Customize, then copy the build prompt." Rename "Compile prompt" → "Get build prompt". Live demos stay P3 (earlier WebGL demos are not in this line) | Claude 02 copy → Codex 02 · demos Claude 01 | `09-2050-prompt-only-1440.png` |
| PX-36 | **P0** | Beta | The candidate line (`dbb15f6`) and `main` have **no beta mode**. `server/beta.js` (invite-only synthetic testers, expiry, admin/sign-up closed, demo AI) exists only on `beta/private-preview-7day` (`adbbfdc`, built on the older `a021912`) and `codex/beta-30-day-extension-prep` (`75b6eff`) | A controlled beta runs on the accepted candidate with the beta guards | Port and accept beta mode on the candidate, or run the beta on a separately accepted line. Founder authorizes the duration | Codex 01 · Codex 03 accepts · founder | `git ls-tree dbb15f6 server/` |
| PX-37 | P2 | W1, W3 | At 390 px the Create toolbar clips its labels ("Create account cop", "Saved on this dev") and the Beginner/Professional switch is not visible | Readable toolbar or an overflow menu | Collapse History, Account copy and Export into a "More" menu below 600 px | Codex 02 | `10-create-editor-390.png` |
| PX-38 | P2 | W2 | No dashboard or app-shell kit in Create. Projects export components individually | A path to an assembled dashboard page | Add an "App dashboard" kit to Create, or a "Assemble into a page" action for projects | Codex 02 / Claude 01 | `scripts/w-ws3.js` |
| PX-39 | P3 | W2 | Project card shows "1 item" and "1 items" | One count with correct plural | Remove the duplicate line | Codex 02 | Projects text in route sweep |
| PX-40 | P1 | W5 | "Implementation brief" opens a prompt titled "Build one UI component from a short brief" | A prompt to **integrate this exact component** into an existing codebase | Add an "Integrate this component" prompt (file placement, dependencies, framework, a11y notes from the recipe) and make it the brief's default. Rename the button "Brief for an AI coding tool" | Claude 02 (prompt copy) · Codex 02 | `scripts/w-comp.js` output |
| PX-41 | P1 | Onboarding | Home hero offers "Explore Components" and "Open AI Studio" only. Create appears only as a topbar word | Create is a first-class start path | Third hero button: "Start a website or funnel" | Codex 02 | home text in route sweep |

## 3. Still open from the earlier register (re-checked on `dbb15f6`)

| ID | Re-check result |
|---|---|
| PX-01 Pricing / "Free" | **Still live**: `#pricing` "Free while Codely grows", Home teaser "See plans", "Free" badge on detail pages. Removal patch exists (`claude/remove-pricing-page` `33614d2`) |
| PX-02 Copy after customize | **Still open**: clipboard contained the original HTML with no `#ff3366` |
| PX-03 Chat context | **Still open** and partly outdated (PX-34) |
| PX-04 AI names | Still five names |
| PX-05 Sidebar | 44 sidebar destinations (57 links including topbar and footer) |
| PX-07, PX-08 Search | "100 components matching" with sort "Featured" for a query |
| PX-11 Tailwind | Still 5 of 6 formats customized |
| PX-13 Intro | Still blocking |
| PX-20 Announcements | "Page loaded" on Motion Studio, Motion Director, 2050, Atlas, Reference Studio, Account |
| PX-23, PX-15, PX-22 | Fixed on `055bda6`, not in `dbb15f6`. Oversized AI Studio icons visible in `08-ai-studio-generate-demo-1440.png` |

## 4. Content and documentation quality audit

| Surface | Observed | Verdict | Action |
|---|---|---|---|
| Homepage messaging | Clear promise ("Build interfaces without starting from zero"), honest demo-mode note, framework list that says "Only formats with real, valid code are offered" | Good | Remove pricing block (PX-01). Add Create path (PX-41). Avoid "production-ready" in the hero until Codex 03's component defects close |
| Homepage "What Codely does" | Opens with a marketing line: "Codely — The Creative Development Platform for the AI Era. Built by a creator, for creators. Build the unbelievable. Without the complexity." | Weak | Replace it with one plain sentence (§1 of the architecture doc) |
| Feature descriptions | Mostly concrete ("Linear, radial, conic and mesh gradients…"). Unified Studio says "cross-tool workflows and a shared vault" without saying what the vault is | Mixed | Explain "vault" ("My designs, saved in this browser") or rename it |
| Empty states | Projects, Collections, Favorites, Brand kits, Recently used and Dashboard all say what to do next, and Create says "No AI key required" | Good | Keep. Add "Sites you build in Create appear here too" after PX-29 |
| Error states | 404: "This page does not exist. The link may be old or mistyped." with recovery links. Form not connected: "Preview inputs never submit or claim success." | Good | — |
| Jargon in UI | "Canonical project configuration", "The canonical compiler creates…", "Create account copy", "Smart Block gradients", "Approved resource", "isolated live preview", "Compile prompt" | Poor for beginners | Plain-language rewrites: "Your project settings", "Codely builds the same pages you see in the editor", "Save a copy to my account", "Gradients", "Start from a component (optional)", "Live preview", "Get build prompt" |
| Tooltips and accessible names | Icon buttons have names (e.g. "Move section up", "Open larger preview"). 6 routes announce "Page loaded" | Good with gaps | PX-20 |
| Help documentation | Learn: 11 lessons with level and duration. Platform guides: 9. No "Using Codely with AI agents" guide and no "Publishing a Create site" guide | Gaps | Add the two guides as Learn lessons (P1, copy by Claude 02) |
| Component descriptions | Short and specific ("Pricing card with a 'Most Popular' tag, feature list and CTA") | Good | Near-duplicate names (IA report) → Claude 01 |
| Export instructions | Component README is excellent (files, dependencies, install, placement, usage). Create package has none (PX-33) | Mixed | PX-33 |
| Licence wording | Component README: "Original code by the Codely Team; free to use in your projects." | Needs founder/legal | Part of PX-01 |
| Technical terms for beginners | "HTML/CSS/JS", "TSX", "Next.js App Router" appear with no explanation at the point of choice | Gap | One-line format hint (onboarding Step 3) |
