# Codely innovation roadmap (creative intelligence and experience)

> Current stewardship update (2026-12-22): Claude Code 02 is unavailable indefinitely. This document retains its original design rationale and historical status at its stated revision. The live four-agent ownership and recovery sequence are in `docs/quality/urc02/CLAUDE02_RECOVERY_AND_OWNERSHIP.md` and `CODELY_TASK_OWNERSHIP.md`. Claude Code 01 now stewards Design Genome and Codely 2050 implementation; Codex 02 owns functional frontend/usability; Codex 01 owns backend/integration; Codex 03 owns independent acceptance. Do not treat the historical "Owner" column below as an active file lock or the old candidate status as current main status.

Owner of this document: Claude 02 (Creative Product Director / Product Experience Architect).
Revision 2, 2026-12-21. Baseline inspected: URC-01 candidate `d9b59e2` on `codex/urc-01-integration` (independently accepted by Codex 03 in `f75ab7a`: controlled beta **NOT READY**, production **HOLD**), compared with `origin/main` `b5ad3e8`.
Scope: the founder's "Next-Generation Creative Intelligence and Innovation Master Plan" (revised 2026-12-21), sections 2–17. Revision 1 (baseline `b5ad3e8`) is superseded by this file; nothing else replaces it.

This is the detailed appendix to [EXPANSION_ROADMAP.md](../EXPANSION_ROADMAP.md). It does not replace `CODELY_MASTER_PLAN.md`, which only the product owner changes. Status words follow the protocol: **Implemented** (code on main), **On candidate** (code on the URC-01 candidate, not yet on main), **Validated** (code plus passing tests/evidence), **Partial**, **Planned**, **Experimental** (isolated branch, not for integration yet), **Blocked**.

Release restrictions that apply to everything below: URC-01 stabilization comes first; controlled beta stays inactive until independent acceptance and founder approval; no public production deploy while the release gate is HOLD; no pricing, tiers or licensing claims. Nothing in this revision touches an entry point, view, server route, beta file or navigation.

## 1. What changed since revision 1

Revision 1 assumed Codely Studio lived only on an unmerged branch. The URC-01 candidate now integrates it (`efc4703`, `ec1fc25`). The Studio suite passes 59 browser assertions in the independent acceptance. That moves the roadmap's centre of gravity from "build creative tools" to "connect and consolidate the creative tools that now exist".

| Area | Revision 1 (main `b5ad3e8`) | Now (candidate `d9b59e2`) |
|---|---|---|
| Gradient Maker, Background Maker | Unmerged branch | **On candidate** (`core/gradient.js`, `core/background.js` with 83 generators, `core/bg-engines.js` with 11 canvas engines, 217 gradient + 53 background presets) |
| Motion Studio, Motion Director | Unmerged branch | **On candidate** (`core/motion.js`: keyframe tracks, 13 easings, 10 triggers, CSS/transition/WAAPI export, comfort audit, 7 project motion profiles) |
| Design Atlas, Reference Studio, Workflow Packs, Studio 2050, Unified Studio | Did not exist | **On candidate** (`platform/studio-*.js`) |
| Component search intelligence | Keyword/fuzzy only | **On candidate** (`core/search-intelligence.js`: intent parsing, framework aliases, compatibility constraints, confidence rules, shared by browser registry and Knowledge Core) |
| Design Genome | Experimental engine | **Experimental v1.1** on this branch, now bridging Atlas and Director (see §3) |

Two new product risks come with that integration. Both are §13 (bloat) problems, and neither is a reason to build anything new:

1. **Three identity shapes.** Brand Kits / Creator directions / project `designSystem` share one shape. Design Atlas keeps a second, flat shape (`primary…muted`, `fontHeading/fontBody/fontMono`, `radius`, `spacingUnit`) and saves it to the Studio vault, not to Brand Kits. Motion Director keeps a third (profile, duration, curve, distance, stagger, reveal, hover, page). A user who builds a brand in Atlas cannot open it in Brand Kits or apply it in Creator.
2. **Ten Studio sidebar entries.** The candidate sidebar (`app.js` lines 316–325) lists Codely Studio, Gradient Maker, Background Maker, Motion Studio, Motion Director, Codely 2050, Design Atlas, Reference Studio, Unified Studio and Workflow Packs as separate top-level links: 10 of 34 fixed links. "Codely Studio" (`#create/studio`) and "Unified Studio" (`#create/unified`) are two hubs for the same tools.

## 2. Prioritized roadmap

Tiers: **T1** immediately valuable and safe during URC-01 (isolated, additive, no entry-point edits); **T2** after URC-01 integrates into main; **T3** after controlled beta; **T4** long-term research.

| # | Initiative (plan §) | Tier | Status now | Build on | Owner | Acceptance standard (summary) |
|---|---|---|---|---|---|---|
| G1 | Design Genome engine + Atlas/Director bridges (§5) | T1 | **Experimental, unit-validated** (15 tests) on `claude/claude02-innovation-roadmap-v2` | Brand Kits, Creator directions, project `designSystem`, Atlas tokens, Director profiles | Claude 02 prototype; Agent 01 contract review; Agent 03 acceptance | See §3 |
| N1 | Consolidate Studio navigation: one "Studio" sidebar entry, tools as cards inside it; merge the two hubs (§3, §13) | T2 | Planned; **founder approved (D1, 2026-12-21)** | `#create/studio` hub, `#create/unified` workflows, existing routes unchanged | Agent 02 (shared shell), Claude 02 IA spec | Sidebar fixed links drop from 34 to 25 or fewer; every old `#create/*` route still opens; command palette still finds each tool by name; keyboard path into each tool in 2 steps or fewer; three themes + 360px |
| G2 | One identity everywhere: Atlas and Director "Save" also offer "Save as Brand Kit"; Brand Kits import Atlas/Director files (§5) | T2 | Engine ready (G1 bridges); UI planned | `#brand-kits`, `CodelyGenome.identities()` | Agent 02 | Existing kits and vault items open unchanged; no localStorage key renamed; anything a bridge cannot carry is shown to the user before saving (`lossy`) |
| G3 | Apply a genome to a Creator project, including the Director motion profile (§5, §8) | T2 | Planned | `Creator.applyDirection`, `CodelyMotion.creatorSettings` | Agent 02 (UI), Agent 01 (schema if motion/type persist in `designSystem`) | Undoable; contrast regressions shown before apply; compiled export carries the tokens and the reduced-motion override |
| C1 | Composition advice in Ask Codely: "how and why" for section order, pairing, hierarchy (§2) | T2 | Partial (related-component tools and search intelligence exist) | `server/ai/tools.js`, `core/search-intelligence.js`, Knowledge Core, Creator kits | Agent 01 (tool), Claude 02 (rules content) | Cites real component IDs only; every rule labelled convention vs measured; deterministic answer works without hosted AI |
| C2 | Colour harmony and type-scale helpers in Brand Kits / Atlas (§2) | T2 | Engine exists twice: `CodelyColor` harmonies (on candidate) and G1 `harmony`/`typeScale` | `core/color.js`, G1 | Agent 02 | Use `CodelyColor` as the single harmony implementation and retire G1 `harmony` at integration; each suggestion shows measured contrast; nothing labelled "best" or "verified" |
| C3 | Section sequencing guide for websites/funnels (§2) | T2 | Planned | Creator kits (`content/creative-kits.js`), Quality Engine | Claude 02 spec, Agent 02 UI | Only reorders existing blocks, undoable; reasons in plain words |
| I1 | Component metadata: style family, function, complexity, a11y status, responsive behaviour, validation status (§6) | T2 | Partial (category, tags, difficulty, frameworks, animated; M0–M4 maturity scorer on `claude/claude02-professional-workflows`) | `schemas/component.schema.json`, registry, `tools/quality/component-maturity.js` | Agent 01 schema, Claude 01 data, Agent 03 audit | Every field derived from a test or a recorded review; missing data shows as "unknown" |
| I2 | Related / alternative component discovery from that metadata (§6) | T3 | Partial (search intelligence on candidate) | `core/search-intelligence.js`, `getRelatedComponents` | Agent 02 | Measured search success on a fixed query set before and after |
| I3 | Retrieval beyond keyword search (embeddings) (§6) | T4 | Not justified yet | Knowledge Core | Agent 01 | Only if the I2 measurement shows the intent parser failing |
| S2 | Studio outputs feed Brand Kits / Creator / Projects (gradient → hero background, motion preset → section motion) (§3, §7) | T2 | Partial (Studio has apply-to-component and a Factory draft; no project link) | `CX.studio`, Creator `customization.background`, block `motion` | Agent 02 | One action from tool to an open project, undoable; same export path as Creator |
| S3 | Canvas-style free layout editor (§3) | T4 | Not recommended | — | — | Revisit only if Creator section editing measurably fails users' layout tasks |
| M1 | Motion presets with reduced-motion pairs and performance budget (§4) | Done on candidate | **On candidate** (every Motion Studio preset has a reduced alternative; comfort audit) | `core/motion.js` | Agent 03 (Studio suite accepted) | Keep: new presets must pass `CodelyMotion.audit` with no warning |
| M2 | Framework-specific motion export (React/Vue) (§4) | T3 | Partial (CSS, transitions, WAAPI JS export) | `core/motion.js` exports | Agent 02 | Only frameworks with an executed export test are listed |
| P1 | Project Command Center: objectives, framework, design system, inventory, decisions, history, validation, continuation package (§8) | T2 | Partial (engines validated, UI pending; Create projects now appear in Projects on candidate) | Project Brain, Context Composer, Time Machine, Agent Pack, Client Workspace, `core/project-blueprint.js` (PW branch) | Agent 02 UI, Agent 01 contracts | Owner-only (two-account test); no duplicated storage; resume without re-entering context |
| L1 | Learning tied to real components (§9) | T2 | Partial (11 lessons in `content/learn.js`) | Learn, component detail pages | Claude 02 content, Agent 02 UI | Each lesson links real component IDs; samples run in `CX.stage()`; lesson records the revision it was checked against |
| X1 | Playground experiments saved and reused in Projects/Brand Kits (§7) | T3 | Partial (Playground draft; Studio vault `codely-studio-v1`) | Playground, Studio vault, Projects | Agent 02 | Experiment saves as a project item and reopens identically |
| F1 | Future Lab experiments documented and housed in Codely 2050 (§10) | T4 | 36 Codely 2050 experiences: **3 working live demos** (echo, monolith, chronos; gate-validated, Agent 03 acceptance pending; see [CODELY_2050_LIVE_DEMOS.md](CODELY_2050_LIVE_DEMOS.md)), 33 prompt-only; Studio 2050 view functional on `claude/claude02-creative-implementation` | `codely2050/`, `core/c2050.js`, `platform/studio-2050.js` | Claude 01/02 | One record per experiment (template in §5); WebGPU only with a working non-WebGPU fallback |
| E1 | Versioned portable formats: genome, component, starter kit, Studio config (§11) | T3 | Partial (component, project, Smart Block, resource schemas; Studio `{codelyStudio:1}` config; genome v1) | `schemas/` | Agent 01 | Version field, additive migration, import never executes code |
| E2 | Custom component registration / user extensions (§11) | T4 | Planned | Factory, sandbox | Agent 01 + security review | User code runs only in the opaque-origin sandbox; no server-side execution |

Deliberately **not** on the list: a new "Motion Lab", "Genome", "Experience Playground" or "Future Lab" page. Motion Lab is Motion Studio + Motion Director. The Experience Playground is the existing Playground plus the Studio tools. Future Lab experiments go into Codely 2050.

## 3. Representative implementation: Design Genome v1.1 (G1)

Files: `core/design-genome.js` (UMD, ES5, no DOM), `tests/design-genome.test.js` (15 tests). Not loaded by `index.html`, so it cannot affect URC-01 or beta.

v1 (revision 1): a genome keeps the Brand Kit / `designSystem` shape under `identity` and adds optional `motion` and `type` layers; versioned safe import; measured-vs-rule audit; accessible variants; `toCSS()` extends `CodelyBrand.toCSS()`.

v1.1 (this revision, additive, same schema version) answers risk 1 in §1:

- `fromAtlas(tokens)` / `toAtlas(genome)`: Design Atlas tokens round-trip exactly. A spacing unit that is not 2, 4 or 8 px is mapped to the nearest named density and reported in `lossy`.
- `fromDirector(config, baseGenome, profileDefaults)` / `toDirector(genome)`: all 7 Motion Director profiles round-trip with no loss. The genome stores the profile id and the exact Director curve (`motion.profile`, `motion.ease`). Customised reveal/hero/hover/page/parallax/loops/intensity/hierarchy values that the genome does not hold are listed in `lossy` instead of being dropped silently.
- `identities(genome)` returns every stored shape at once: `brandKit`, `designSystem`, `atlas`, `director`.
- The genome's copies of the Director profile ids and curves are asserted equal to `core/motion.js`, so drift fails the suite.
- Motion clamps widened to the Director's ranges (duration up to 1600 ms, distance up to 80 px). Old genomes still parse.

| Criterion | Result |
|---|---|
| No new token system: every output is a shape Codely already stores | Pass (Brand Kit, `designSystem`, Atlas, Director round-trip tests) |
| Atlas → genome → `Project.normalize` gives a valid project | Pass |
| All 4 Creator directions validate through `Project.normalize` | Pass |
| All 7 Director profiles round-trip with zero loss | Pass |
| Lossy conversions are reported, not silent | Pass |
| Import safety (colours, fonts, easings, profiles, size, schema/version) | Pass |
| Reduced-motion alternative always exported | Pass |
| Findings distinguish measured from rule of thumb; no quality claim | Pass |
| Rest of the suite unchanged | Recorded in `CODELY_PROGRESS.md` for this branch |
| Browser/UI acceptance | Not applicable (no UI). Required for G2/G3 |
| Independent acceptance (Agent 03) | **Pending** |

## 4. Where each capability lives (bloat check, plan §13)

| Capability | Home | New top-level nav item? |
|---|---|---|
| Genome, harmony, type scale | Brand Kits (Atlas becomes an editor for it after G2) | No |
| Apply identity, section sequencing, motion per section | Creator | No |
| Gradient, background, motion, atlas, reference, packs, 2050 | One Studio entry (N1) | Removes nine |
| Composition "why" answers | Ask Codely + component detail | No |
| Project context and continuation | Projects | No (a tab inside Projects) |
| Learning | Learn + links from component pages | No |
| Experimental WebGL/WebGPU | Codely 2050 | No |

N1 seven-question check: (1) exists: yes, two Studio hubs already list every tool; (2) belongs: inside Studio; (3) value: a shorter sidebar and one place to start creative work; (4) dependencies: `app.js` sidebar and `platform/shell.js` palette, owned by Agent 02; (5) complexity: low, routes unchanged; (6) discoverability: tools stay reachable from the hub, the palette and search; (7) acceptance: see the N1 row.

Rule for any future proposal: answer the seven questions in the PR description and show the sidebar link count before and after. The count should go down.

## 5. Quality and governance standard (plan §12)

A significant change is accepted only with all of these recorded in its handoff:

1. **Works:** the user task completes end to end on localhost:8080 (`npm run dev:sync`), with the revision recorded.
2. **Tests:** unit tests for `core/` logic; browser test for any UI; `npm run verify` green.
3. **Accessibility:** keyboard path, visible focus, labels, measured contrast, reduced-motion behaviour, 360px, three themes.
4. **Security:** no new public files, user code only in the sandbox, import additive and validated, no secrets client-side.
5. **Performance:** no new eager script on the critical path (the candidate already decodes about 4.83 MB of JavaScript eagerly); animations default to transform/opacity; WebGL/WebGPU has a static fallback.
6. **Export:** exported code runs unchanged in the sandbox and passes the Quality Engine.
7. **Honesty:** measured vs heuristic labelled; no invented counts, compatibility or quality claims; unfinished = "Coming Soon" and disabled.
8. **Integration:** names the existing module it extends and shows no data is duplicated.
9. **Independent acceptance:** Agent 03 before merge to main.

Screenshots alone never satisfy any line.

Future Lab record (F1), one per experiment: creative purpose · technical feasibility · browser requirements · performance cost · accessibility limits · fallback behaviour · architecture · export requirements · real-world use cases · status (Experimental until accepted). Speculative technology is labelled Experimental in the UI.

## 6. Sequencing

1. **Now (T1, during URC-01):** G1 v1.1 (done here, awaiting Agent 03). Specs for N1, C1, C3 and the L1 lesson list can be written without touching runtime files.
2. **After URC-01 reaches main (T2):** N1 first (cheapest, biggest clarity gain), then G2 → G3 → S2, then C2/C3, P1, I1, L1. One batch at a time, each on its own branch with an ownership claim.
3. **After beta (T3):** I2, M2, X1, E1.
4. **Research (T4):** I3, S3, E2, WebGPU and spatial UI in Codely 2050.

## 7. Open decisions for the founder

- **D1 — DECIDED 2026-12-21 by the founder:** one "Studio" sidebar entry with one hub. Implementation is N1, after URC-01 reaches main (spec in §8).
- **D2 — DECIDED 2026-12-21 by the founder:** per-project overrides in `designSystem`. Typography, motion and other applicable settings are kept inside each project's design configuration. Brand Kits provide reusable defaults; projects support independent overrides. Implemented: genome v2 inheritance API (link, override, reset, sync, resolve, detach), `core/project.js` preserves layers and inherits, `core/store.js` preserves layers in Brand Kits.
- **D3 — DECIDED 2026-12-21 by the founder:** Design Atlas is the shared visual editor for Brand Kits and design identities. Brand Kits remain the organizational and reusable identity layer. Implemented: Atlas now loads/saves Brand Kits, edits motion (Director profiles), type scale, and exports Genome JSON.

## 8. N1 specification: one Studio entry (approved D1)

For Agent 02 after URC-01 reaches main. Claim `app.js` (sidebar), `platform/shell.js` (palette) and `platform/studio-tools.js` / `platform/studio-unified.js` (hubs) first.

1. **Sidebar:** replace the ten links in `app.js` (Codely Studio … Workflow Packs) with one link, "Studio" → `#create/studio`. The link shows as active for every `#create/<tool>` route except `#create` itself (the Website & Funnel Creator) and `#create/saved`.
2. **One hub:** `#create/studio` becomes the only hub. Move the Unified Studio content (recent work, creative workflows) into it as sections below the tool cards. `#create/unified` keeps working and redirects to `#create/studio` (`history.replaceState`), so old links and saved bookmarks still land.
3. **Tool cards on the hub:** Gradient Maker, Background Maker, Motion Studio, Motion Director, Design Atlas, Reference Studio, Workflow Packs, Codely 2050, My Studio designs. Each card is one link: name, one-line purpose, no badge counts that are not measured.
4. **Inside a tool:** a small "Studio" back link and a tool switcher (a `<nav aria-label="Studio tools">` with the same nine links) at the top of every `#create/<tool>` view, so moving between tools never needs the sidebar.
5. **Unchanged:** every route, every view, the command palette entries (each tool stays searchable by name), the Studio vault key `codely-studio-v1`, Studio exports.

Acceptance: sidebar fixed links 34 → 25 or fewer (counted in `app.js`, before and after in the PR); each tool reachable from the sidebar in two activations by keyboard; `#create/unified` and every `#create/<tool>` deep link still open the right view; `npm run e2e:studio` passes unchanged or with updated selectors only; three themes, 360px, no horizontal overflow; Agent 03 acceptance.
