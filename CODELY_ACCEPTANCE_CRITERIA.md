# Codely acceptance criteria

Owner: Claude 02 (Product Experience and Beta Readiness Lead). Status: **proposal for Codex 03 acceptance testing**. Production remains **HOLD**.

Detailed acceptance criteria for the five priority areas identified in the beta readiness review. Each section defines the current state, the target behaviour, specific test scenarios and pass/fail criteria. Codex 03 (independent QA) uses these criteria for acceptance testing. Codex 02 implements the changes.

## 1. Create and Projects integration (PX-29, P1)

### Current state

A site built in Create (`#creator/<id>`) is stored separately from workspace Projects (`#projects`). Create shows "Saved on this device" and "Open account project", but neither surfaces Create sites in the Projects list. The Dashboard copy says "Creator account copies… are not included in these workspace totals."

### Target behaviour

The Projects page lists both component-set projects (from "Add to project" on a component) and Create site projects (from the Create editor). Each project has a type indicator: "Components" or "Site".

### Acceptance criteria

| # | Scenario | Pass criteria |
|---|---|---|
| 1.1 | Member creates a new site in Create and saves it | The site appears in `#projects` within 1 second of saving, with type "Site" |
| 1.2 | Member opens `#projects` with both component projects and Create sites | Both types are listed. Each has a visible type chip ("Components" or "Site") |
| 1.3 | Member clicks a Create site in Projects | Opens the Create editor at `#creator/<id>` with the saved state restored |
| 1.4 | Member clicks a component project in Projects | Opens the project detail view (unchanged from current behaviour) |
| 1.5 | Dashboard totals | Dashboard project count includes both component projects and Create sites |
| 1.6 | Empty state | Projects empty state mentions both types: "Start a component project or create a site" |
| 1.7 | Delete a Create site from Projects | The site is removed from both Projects and the Create "Open account project" list |
| 1.8 | Data format | Create sites use the same localStorage key namespace and can coexist with component projects without collision |

### Out of scope (P2, later)

- Shared storage backend for projects across devices
- Insert a component from the library directly into a Create page

---

## 2. Separation of project objectives from generated website content (PX-30, P1)

### Current state

When a member enters a project objective (e.g. "Build a modern SaaS landing page"), the objective text is printed as the hero heading of the generated site. The member's internal goal becomes the site's public copy.

### Target behaviour

The project objective is stored and displayed only in the project metadata (project detail, dashboard, project list). The generated site's hero heading uses a placeholder or a separate "Site title" field that the member can edit.

### Acceptance criteria

| # | Scenario | Pass criteria |
|---|---|---|
| 2.1 | Member enters objective "Build a modern SaaS landing page" | The objective appears in the project detail panel, not in the site preview's hero heading |
| 2.2 | Generated site hero | The hero heading uses a default placeholder (e.g. "Your headline here") or a separate "Site title" field |
| 2.3 | Editing the objective | Changing the objective does not change any text in the generated site |
| 2.4 | Editing the site title | Changing the site title (in the editor) does not change the objective |
| 2.5 | Export | The ZIP export includes the site title in the HTML, not the objective |
| 2.6 | Project list display | The project list shows the objective as a description, and the site title (if set) as the project name |

---

## 3. Project-specific downloadable README files (PX-33, P1)

### Current state

The Create export ZIP does not include a README. The member downloads a ZIP with HTML/CSS/JS files and no instructions on how to use them, what framework they target, or what customizations were made.

### Target behaviour

Every Create export ZIP includes a `README.md` file that is specific to that project: it names the project, lists the included files, describes the design system choices, and provides paste instructions for the target platform.

### Acceptance criteria

| # | Scenario | Pass criteria |
|---|---|---|
| 3.1 | Export a Create site as ZIP | The ZIP root contains `README.md` |
| 3.2 | README content — project identity | README includes the project name (or objective), creation date, and Codely version |
| 3.3 | README content — file manifest | README lists every file in the ZIP with a one-line description |
| 3.4 | README content — design system | README names the active design system (e.g. "Modern SaaS") and lists the primary colours, fonts and spacing values used |
| 3.5 | README content — usage instructions | README includes "How to use" instructions: open `index.html` in a browser, or paste into a page builder |
| 3.6 | README content — platform-specific | If the export is for a specific framework (React, Next.js), the README includes framework-specific setup steps |
| 3.7 | README accuracy | The design system named in the README matches the design system actually applied in the exported code (not the select label — see PX-31) |
| 3.8 | Component ZIP comparison | Component detail ZIPs already include a README. The Create README should follow the same format and tone |

---

## 4. Context-aware Ask Codely assistance (PX-03, PX-34, P1)

### Current state

The floating "Ask AI" chat (local rule-based helper) gives generic answers that ignore the current page context. On a component detail page, asking "Make this pricing card use a blue accent" returns unrelated recipe suggestions. On the Create editor, asking for help gives instructions that reference the Classic UI (Code Library, Explorer) rather than the current interface.

### Target behaviour

The Ask Codely chat detects the current page, the open component or project, and the user's intent, and responds with contextually relevant answers that reference the actual UI controls visible on screen.

### Acceptance criteria

| # | Scenario | Current page | User message | Pass criteria |
|---|---|---|---|---|
| 4.1 | Customize intent | Component detail (`#component/highlighted-pricing-card`) | "Make this card use a blue accent" | Response mentions the Customize panel's Accent colour control. Does not list unrelated recipes |
| 4.2 | Platform intent | Component detail | "How do I add this to WordPress?" | Response links to the WordPress platform guide (`#platform-wordpress`) or the relevant Learn lesson |
| 4.3 | Explain intent | Component detail | "Explain how this component works" | Response describes the open component's structure, not a generic explanation |
| 4.4 | Create help | Create editor (`#creator/<id>`) | "How do I change the font?" | Response references the design system panel in the Create editor, not the Code Library |
| 4.5 | 2050 help | Codely 2050 (`#create/2050`) | "What do I do with this prompt?" | Response explains how to use the compiled prompt with an AI coding tool (Cursor, Windsurf, Claude) |
| 4.6 | Navigation help | Any page | "Where is the gradient maker?" | Response gives the correct route (`#create/gradient`) |
| 4.7 | No hallucination | Any page | "Can Codely deploy my site?" | Response says deployment is not available, not a made-up workflow |
| 4.8 | Generic fallback | Any page | Unrecognized intent | Response acknowledges the question and suggests relevant starting points, never lists random recipes |
| 4.9 | Context signal | Component detail | Any question | The chat's internal context includes the current route and open component ID |
| 4.10 | Classic UI references removed | Any page | Any question about navigation | Response never references "Code Library", "Explorer" or "Find My Component" as primary destinations (references to Classic should use current names or say "More tools") |

### Implementation notes for Codex 02

The local rule-based chat already has an intent detection system. The changes are:
1. Pass `window.location.hash` and the current component/project ID to the chat's context
2. Add intent rules for: customize (→ Customize panel), platform (→ platform guide), explain (→ component structure), navigate (→ route lookup)
3. Update the response templates to use current UI names
4. Add a "component is open" rule that suppresses recipe suggestions when a component detail page is active

---

## 5. Functional Codely 2050 interactive demonstrations (PX-35, P3)

### Current state

All 36 Codely 2050 experiences are `status: 'prompt'` — complete structured prompts but no rendered output. The source comment says "the 9 that get live demos" for the flagship experiences, but no demo code exists in `dbb15f6` or any reachable branch. The runtime scaffolding (`kit.js`, `core/c2050.js`) is present and functional but has no demos to run.

### Target behaviour

At least 2–3 flagship experiences ship with interactive demonstrations: rendered HTML/CSS/JS pages that implement the blueprint's concept, running in a sandboxed iframe within the Codely 2050 detail view. The status changes from `'prompt'` to `'demo'` for these experiences.

### Acceptance criteria for a single interactive demo

| # | Scenario | Pass criteria |
|---|---|---|
| 5.1 | Demo renders | The experience detail view shows a live iframe preview instead of (or alongside) the "Prompt only" chip |
| 5.2 | Sections implemented | At least the Hero and one content section from the blueprint are rendered with the specified layout |
| 5.3 | Motion works | The entrance animation and at least one scroll-driven or hover effect from the blueprint's motion storyboard are implemented |
| 5.4 | Palette applied | The demo uses the blueprint's palette colours (or the user's customized palette if they changed it) |
| 5.5 | Typography applied | The demo uses the blueprint's specified display and body fonts |
| 5.6 | Responsive | The demo is usable at 1440×900 and 390×844 without horizontal overflow |
| 5.7 | Reduced motion | With `prefers-reduced-motion: reduce`, animations are disabled per the blueprint's reduced-motion spec |
| 5.8 | Sandbox isolation | The demo runs in `kit.js`'s sandbox: no access to the parent page's DOM, localStorage or network |
| 5.9 | Performance | The demo loads in under 3 seconds on a simulated 3G connection. Total asset size under the blueprint's budget |
| 5.10 | Customization preview | Changing the palette or typography in the customizer updates the demo preview in real time |
| 5.11 | Status field | The experience object's `status` changes from `'prompt'` to `'demo'` and the UI shows a "Live demo" chip instead of "Prompt only" |

### Recommended first demos (by feasibility)

| Priority | Experience | Why |
|---|---|---|
| 1 | KINETIC TYPE | CSS-only (no WebGL/Canvas), lightest budget (35 KB), strong visual impact |
| 2 | ECHO | CSS-only, editorial pacing, demonstrates scroll-driven effects |
| 3 | AETHER | WebGL flagship, the signature experience, highest wow factor but most complex |

### Out of scope

- Building demos for all 36 experiences (that is a P3+ roadmap item)
- Server-side rendering or build tooling for demos
- Demos that require external assets (images, videos, audio files) — use generated/placeholder content
