# Codely user journey matrix

Revision evaluated: `dbb15f6`. Evidence type: **simulated persona walkthroughs** (scripted browser runs plus heuristic judgement by Claude 02). These are not observations of real people. Every "can they…" verdict below is a hypothesis to test with the beta cohort in [the controlled beta plan](CODELY_CONTROLLED_BETA_PLAN.md).

Verdict key: **Yes** = the path exists and needs no outside help · **With help** = possible, but the persona needs a guide, lesson or prior knowledge · **No** = the product doesn't support it yet.

## 1. Summary

| Persona | Understand what Codely is | Discover the right capability | Complete meaningful work unaided | Biggest blocker |
|---|---|---|---|---|
| Beginner, no coding | With help | With help | With help (single component); Yes (Create kit preview); No (publishing a Create site) | Doesn't know what to do with HTML/CSS files. Copy after customizing loses changes (PX-02). Create ZIP has no README (PX-33) |
| Vibe coder using AI agents | Yes | With help | Yes for components and 2050 prompts | Implementation brief is a "build a new component" prompt, not "integrate this one". Chat ignores context (PX-03) |
| Professional frontend developer | Yes | Yes | Yes | Copy copies one file (PX-02). Tailwind export ignores customization (PX-11). Search count capped (PX-07) |
| Web and funnel designer | Yes | With help | Yes (Create funnel kits, Templates packs) | Two "build a page" paths (Create vs Templates → Playground). Objective text leaks into the page (PX-30) |
| Freelancer building client sites | With help | With help | Partly | No client separation. Create sites missing from Projects (PX-29). Brand kits don't reach Create |
| Agency managing multiple projects | With help | With help | No | Device-local only, no sharing or sync, no client workspace in the UI (PX-28). Expected for beta, must be disclosed |

## 2. Persona detail

### 2.1 Beginner with no coding experience
**Goal:** "Put a nice pricing section on my Systeme.io page."

| Step | What they meet | Verdict | Issue |
|---|---|---|---|
| Arrive | Sign-in card only: "Sign in to explore, customize and export every component." No public explanation | With help | Members-only by design. The invitation must explain Codely (tester guide does) |
| First sign-in | Full-screen terminal intro "codely init --lab… Enter the Lab" with Skip and Simple mode | With help | Developer metaphor for a non-developer. Blocks the app until dismissed (PX-13) |
| Home | Hero "Build interfaces without starting from zero" with search and "Explore Components / Open AI Studio" | Yes | Good. But "PRICING · Free while Codely grows · See plans" further down (PX-01) |
| Search "pricing" | Relevant results. Header says "100 components matching" | Yes | Count is the cap (PX-07) |
| Detail | 6 action buttons, 6 format tabs, colour list including "Colour #141B28" | With help | Raw-hex labels (PX-10). No hint which format to choose |
| Customize, then Copy | Copies `index.html` only. Colour change is in `style.css` | **No** | Silent loss of their work (PX-02). Biggest beginner risk |
| Paste into builder | "Platform paste guide" button and Learn lesson 01 exist | With help | Not suggested at the moment of copying |
| Ask for help | Floating chat answers "Browse the Code Library… Click 'Use'… in the drawer" | **No** | Describes the Classic UI, not the page they're on (PX-34) |
| Create path | 5 kits, 3 fields, editable preview in ~3 s. Beginner/Professional toggle | Yes | Excellent first-value moment. But export is a ZIP of HTML, JSON and Markdown with no "how to publish" README (PX-33) |

**Verdict:** a beginner can get a good-looking result in Create within minutes, but can't reliably get *their customized* code into a builder without help. Fix PX-02, PX-33 and PX-34 before inviting beginners.

### 2.2 Vibe coder using AI coding agents (Cursor, Claude Code, Lovable, Bolt…)
**Goal:** "Get a component or a whole page style into my repo through my agent."

| Step | Verdict | Note |
|---|---|---|
| Find a component by describing it | Yes | Natural-language search works well for common UI (IA report on `0c1d0da`) |
| Get context for the agent | With help | "Implementation brief" opens Prompts › "Build one UI component from a short brief" with the component as context. It asks the agent to *build* a component, not to *integrate* the chosen one |
| Download code with README | Yes | Component ZIP README lists files, dependencies, install and placement per format |
| Whole-site hand-off | Yes | Create export contains `project.json`, `blueprint.json`, `DESIGN.md`, `design-tokens.css/json`. Good agent context, but nothing tells the user that this is what it is for |
| Codely 2050 | Yes | Customize then "Compile prompt". All 36 are prompt-only (PX-35). Works well for this persona *if* labelled as agent blueprints |
| Continue an existing project | With help | Prompts can include "a saved creative project", but only Create projects, and only on this device |

**Verdict:** strongest fit today. Needs naming ("Brief for an AI coding tool"), an "integrate this component" prompt, and a one-page "Use Codely with your AI agent" guide.

### 2.3 Professional frontend developer
| Need | Verdict | Note |
|---|---|---|
| Quality code in their framework | Yes | HTML, React, TSX, Next.js, Tailwind (where shipped), Systeme.io |
| Customized code | With help | Copy = one file (PX-02). Tailwind export not customized and not disclosed (PX-11). ZIP has everything else |
| Accessibility evidence | Yes | Per-component check and notes |
| Efficient browsing | Yes | Filters in the URL, sort, keyboard command menu (Ctrl K) |
| Trust signals | With help | 937 undocumented-selector warnings and open component defects (Codex 03 list). Don't claim "production-ready" on Home until those close |

### 2.4 Web and funnel designer
| Need | Verdict | Note |
|---|---|---|
| Funnel pages | Yes | Create › Funnels (Lead inquiry, Product launch, 3 connected pages each, form honestly "not connected"). Templates › 8 funnel packs |
| Visual control | Yes | Design systems, gradient, motion, section order, responsive preview |
| On-brand output | With help | Brand kits apply to components, not to Create sites |
| Builder hand-off (Systeme.io, HighLevel, ClickFunnels…) | With help | Paste guides per platform, but the Create export has no per-platform guide |
| Copy quality | **No** | The "Primary objective" field is shown to visitors as hero text (PX-30) |

### 2.5 Freelancer building client websites
| Need | Verdict | Note |
|---|---|---|
| Start fast from a kit | Yes | Create |
| One place per client | Partly | Projects (component sets) and Create sites are separate lists (PX-29) |
| Client branding | Partly | Brand kits work on components only |
| Deliverable | Yes | Create ZIP with pages, assets and design documentation. Needs a README |
| Back-up / move devices | With help | Settings › Export workspace (.json). Create sites: "Save a copy to my account" (labelled "Create account copy") |

### 2.6 Agency managing multiple projects
Not a beta target. Multi-user, sharing, sync, client previews and Agent Packs don't exist in the UI. Project "Share" creates a read-only link carrying the code, which works for showing a single component set. Recommend: **exclude agencies from the first cohort** and say so.

## 3. Cross-persona discoverability findings

| Finding | Personas hit | ID |
|---|---|---|
| 44-item sidebar shows tools before the core path | Beginner, designer | PX-05 |
| Five AI names | All | PX-04 |
| Create is in the topbar, but the Home hero buttons don't mention it | Beginner, designer, freelancer | PX-41 (new, P1) |
| Learn lesson 01 not linked from first use | Beginner | PX-27 |
| Two project lists | Freelancer, designer | PX-29 |
| 2050 described as "immersive experiences" but delivers prompts | Designer, vibe coder | PX-35 |

PX-41 detail: the Home hero offers "Explore Components" and "Open AI Studio". Create, the fastest way to a complete result, appears only as a topbar word. Add a third hero path: "Start a website or funnel".
