# Codely innovation roadmap (creative intelligence and experience)

Owner of this document: Claude 02 (Creative Product Director / Product Experience Architect).
Baseline inspected: `origin/main` `b5ad3e8` (2026-12-20), plus unmerged branches named below.
Scope: the founder's "Next-Generation Creative Intelligence and Innovation Master Plan" (2026-12-20), sections 2–14.

This is a detailed appendix to [EXPANSION_ROADMAP.md](../EXPANSION_ROADMAP.md). It does not replace `CODELY_MASTER_PLAN.md`, which only the product owner changes. Status words follow the protocol: **Implemented** (code on main), **Validated** (code plus passing tests/evidence), **Partial**, **Planned**, **Experimental** (isolated branch, not for integration yet), **Blocked**.

Release restrictions that apply to everything below: URC-01 stabilization comes first; controlled beta stays inactive until independent acceptance and founder approval; no public production deploy while the release gate is HOLD; no pricing, tiers or licensing claims.

## 1. The finding that shapes the whole roadmap

Most of what the plan asks for already has a foundation on main. The risk is not missing capability; it is building a second version of something that exists. Five overlaps matter most:

| Plan asks for | Already on main | Therefore |
|---|---|---|
| Design Genome, Brand identity, token editing | Brand Kits (`core/brand.js`, `#brand-kits`): colours, fonts, radius, spacing, shadow, contrast checks, CSS/JSON/Tailwind export, non-destructive apply. Creator design directions (`core/creator.js`, 4) and the canonical project `designSystem` (`core/project.js`) use **the same shape** | Extend that one shape. Do not add a token system. Prototype delivered: `core/design-genome.js` |
| Unified Studio workspace, layers, undo/redo, responsive preview, version history | Creator (`#create`, `platform/creator.js`): pages/sections, content/design/gradient/motion editing, responsive preview, undo, local save/reopen, revision restore; Project Time Machine (`core/project-state.js`); Configurator/Remix (`core/customize.js`) | Creator is the unified editor. Grow it; do not start a canvas editor beside it |
| Motion Lab, Gradient Maker, Background Maker | Unmerged `claude/agent01-creative-studio` (`f3fff68`, `a17deab`, on `5761fca`): Gradient Maker, Background Maker, Motion Studio, Motion Director, `core/motion.js` (743 lines), `core/gradient.js`, `core/color.js`, 2 unit suites, 1 browser suite. ~7,700 lines. Touches `index.html` and `platform/shell.js` | Re-base and review that branch after URC-01 instead of rebuilding |
| Component Intelligence | `core/registry.js` (949 approved resources with relations), `core/compatibility.js`, Smart Block contract, Knowledge Core, Ask Codely read-only tools (`searchComponents`, `getRelatedComponents`, `getRelatedResources`, ...) | Add accurate metadata fields to the existing registry; no new index or vector store yet |
| Project Command Center | Canonical project schema v1, account persistence with tenant isolation, Project Brain, Project Context Composer, Time Machine, Agent Pack engine, Client Workspace / Brand Vault | It is mostly a UI and linking job for Agent 02 on contracts Agent 01 already owns |

## 2. Prioritized roadmap

Tiers: **T1** immediately valuable and safe during URC-01 (isolated, additive, no entry-point edits); **T2** after URC-01; **T3** after controlled beta; **T4** long-term research.

| # | Initiative (plan §) | Tier | Status now | Build on | Owner | Acceptance standard (summary) |
|---|---|---|---|---|---|---|
| G1 | Design Genome engine (§5) | T1 | **Experimental, unit-validated** on `claude/claude02-innovation-roadmap` | Brand Kits, Creator directions, project `designSystem` | Claude 02 prototype; Agent 01 contract review | See §3 |
| G2 | Genome in Brand Kits UI (save/load/export motion + type) (§5) | T2 | Planned | `#brand-kits`, `CodelyGenome` | Agent 02 | Existing kits open unchanged; export adds motion/type tokens; three themes + 360px; no localStorage key renamed |
| G3 | Apply a genome to a Creator project (§5, §8) | T2 | Planned | `Creator.applyDirection` / `restoreDirection` | Agent 02 (UI), Agent 01 (schema if motion/type persist) | Apply is undoable; contrast regressions shown before apply; compiled export carries the tokens |
| C1 | Composition advice in Ask Codely: "how and why" for section order, pairing, hierarchy (§2) | T2 | Partial (related-component tools exist) | `server/ai/tools.js`, Knowledge Core, Creator kits | Agent 01 (tool), Claude 02 (rules content) | Advice cites real component IDs only; every rule is labelled as convention vs measured; deterministic answer works without hosted AI |
| C2 | Colour harmony and type-scale helpers in Brand Kits / Creator (§2) | T2 | Engine done (G1 `harmony`, `typeScale`) | G1 | Agent 02 | Each suggestion shows measured contrast; nothing labelled "best" or "verified" |
| C3 | Section sequencing guide for websites/funnels (§2) | T2 | Planned | Creator kits (3 website, 2 funnel), Quality Engine | Claude 02 spec, Agent 02 UI | Suggestions only reorder existing blocks, undoable; reasons are shown in plain words |
| I1 | Component metadata: style family, function, complexity, a11y status, responsive behaviour, validation status (§6) | T2 | Partial (category, tags, difficulty, frameworks, animated exist) | `schemas/component.schema.json`, Factory, registry | Agent 01 schema, Claude 01 data, Agent 03 audit | Every new field is derived from a test or a recorded review, never guessed; missing data shows as "unknown" |
| I2 | Related / alternative component discovery from that metadata (§6) | T3 | Planned | `getRelatedComponents`, search | Agent 02 | Measured search success on a fixed query set before and after |
| I3 | Retrieval beyond keyword/fuzzy search (embeddings) (§6) | T4 | Planned, not justified yet | Knowledge Core | Agent 01 | Only if I2 measurement shows keyword search failing |
| S1 | Merge Creative Studio + Motion Studio branch into main (§3, §4, §7) | T2 | **Experimental, unmerged** (`claude/agent01-creative-studio`) | That branch | Agent 02 rebase/review, Agent 03 acceptance | Rebased on current main; its own tests pass; no new top-level nav item (tools live under one Studio entry); reduced-motion fallbacks on every preview; exports pass Quality Engine |
| S2 | Studio outputs feed Brand Kits / Creator / Projects (gradient → hero background, motion preset → section motion) (§3, §7) | T2 | Planned | S1, Creator `customization.background`, block `motion` | Agent 02 | One click from tool to an open project, undoable; same export path as Creator |
| S3 | Canvas-style free layout editor (§3) | T4 | Not recommended now | — | — | Revisit only if Creator section editing measurably fails users' layout tasks |
| M1 | Motion presets with reduced-motion pairs and performance budget (§4) | T2 | Partial (Creator `motion` per block; `core/motion.js` unmerged) | S1, G1 motion tokens | Agent 02 | Each preset declares its reduced alternative; only transform/opacity animated by default; preview respects `html[data-motion=reduce]` |
| M2 | Timeline / keyframe editor and framework export (§4) | T3 | Partial on unmerged branch (Motion Director) | S1 | Agent 02 | Exported CSS runs unchanged in the sandbox; React/Vue export only where tested |
| P1 | Project Command Center page: objectives, framework, design system, inventory, decisions, history, validation, continuation package (§8) | T2 | Partial (engines validated, UI pending) | Project Brain, Context Composer, Time Machine, Agent Pack, Client Workspace | Agent 02 UI, Agent 01 contracts | Owner-only (two-account test); no duplicated storage; resume without re-entering context |
| L1 | Learning tied to real components (§9) | T2 | Partial (11 lessons in `content/learn.js`) | Learn, component detail pages | Claude 02 content, Agent 02 UI | Each lesson links to real component IDs; code samples run in `CX.stage()`; lesson lists the Codely version it was checked against |
| X1 | Playground experiments saved and reused in Projects/Brand Kits (§7) | T3 | Partial (Playground draft `codely-pg-draft`) | Playground, Projects | Agent 02 | Experiment saves as a project item and reopens identically |
| F1 | Future Lab experiments documented and housed in Codely 2050 (§10) | T4 | 36 Codely 2050 experiences exist (9 flagship, 27 concept), mostly prompt-only | `codely2050/`, `core/c2050.js` | Claude 01/02 | One-page record per experiment (§5 below); WebGPU only with a working non-WebGPU fallback |
| E1 | Versioned portable formats: genome, component, starter kit (§11) | T3 | Partial (component, project, Smart Block, resource schemas exist; genome v1 added) | `schemas/` | Agent 01 | Version field, additive migration, import never executes code |
| E2 | Custom component registration / user extensions (§11) | T4 | Planned | Factory, sandbox | Agent 01 + security review | User code only ever runs in the opaque-origin sandbox; no server-side execution |

What is deliberately **not** on the list: a new top-level "Motion Lab", "Genome" or "Future Lab" page. Each capability lives inside Brand Kits, Creator, Studio, Ask Codely, Learn or Codely 2050 (see §4).

## 3. Representative implementation delivered: Design Genome engine (G1)

File: `core/design-genome.js` (UMD, ES5, no DOM). Tests: `tests/design-genome.test.js` (9 tests).
Not loaded by `index.html` and not shown in any view yet, so it cannot affect URC-01 or beta.

What it does:

- `create(input)` / `parse(input)` accept a Brand Kit, a Creator direction, a project `designSystem`, or a serialized genome. The identity part keeps the existing shape exactly. Two optional layers are added: `motion` (duration, easing, distance, stagger, reduced-motion behaviour) and `type` (base size, modular ratio, line height).
- `toBrandKit()` / `toDesignSystem()` return the existing shapes; the tests prove all four Creator directions survive `Project.normalize` unchanged.
- `toCSS()` is `CodelyBrand.toCSS()` plus motion and type variables and an always-present `prefers-reduced-motion` override.
- `audit()` labels every finding `measured` (WCAG contrast maths from `core/brand.js`) or `rule` (stated rule of thumb), and returns a note saying it is not an independent quality review.
- `harmony(hex, background)` gives colour-wheel suggestions with their own measured contrast; the wheel is labelled a convention.
- `variant(genome, changes)` makes a new genome and reports any contrast check that passed before and fails now.
- `serialize()` / `parse()` are versioned (`codely.design-genome` v1), size-capped at 20 KB, whitelist every key, reject non-hex colours, unknown font roles and unknown easings, and never execute input.

Acceptance standard and result:

| Criterion | Result |
|---|---|
| No second token system: identity shape identical to Brand Kit / designSystem | Pass (round-trip tests) |
| Every Creator direction validates through `Project.normalize` after conversion | Pass (4/4) |
| Import is safe: invalid colours, fonts, easings, oversize and wrong schema/version rejected; values clamped | Pass |
| Reduced-motion alternative always exported | Pass |
| Accessibility regressions in variants are surfaced | Pass |
| Findings distinguish measured from heuristic; no quality claim | Pass |
| Full suite unchanged otherwise | `npm run verify`: lint, repository checks, 140/140 unit tests, isolated HTTP smoke |
| Browser/UI acceptance | Not applicable yet (no UI). Required for G2/G3 |
| Independent acceptance (Agent 03) | **Pending** |

## 4. Where each capability lives (bloat check, plan §13)

| Capability | Home | New top-level nav item? |
|---|---|---|
| Genome, harmony, type scale | Brand Kits | No |
| Apply identity, section sequencing, motion per section | Creator | No |
| Gradient, background, pattern, motion tools | One Studio entry (from S1) | One entry replaces several; sidebar count must not rise |
| Composition "why" answers | Ask Codely + component detail | No |
| Project context and continuation | Projects | No (a tab inside Projects) |
| Learning | Learn + links from component pages | No |
| Experimental WebGL/WebGPU | Codely 2050 | No |

Rule for any future proposal: answer the seven questions in plan §13 in the PR description, and show the sidebar item count before and after. The product register on `claude/claude02-product-experience` recorded a 44-item sidebar on review candidate `9cc93dc`; that number should shrink, not grow.

## 5. Quality and governance standard (plan §12)

A significant change is accepted only with all of these recorded in its handoff:

1. **Works:** the user task completes end to end on localhost:8080 (`npm run dev:sync`), with the revision recorded.
2. **Tests:** unit tests for `core/` logic; browser test for any UI; `npm run verify` green.
3. **Accessibility:** keyboard path, visible focus, labels, contrast measured, reduced-motion behaviour, 360px, three themes.
4. **Security:** no new `PUBLIC` files, user code only in the sandbox, import is additive and validated, no secrets client-side.
5. **Performance:** no eager loading of new heavy scripts; animations default to transform/opacity; WebGL/WebGPU has a static fallback.
6. **Export:** exported code runs unchanged in the sandbox and passes the Quality Engine.
7. **Honesty:** measured vs heuristic labelled; no invented counts, compatibility or quality claims; unfinished = "Coming Soon" and disabled.
8. **Integration:** shows which existing module it extends and that no data is duplicated.
9. **Independent acceptance:** Agent 03 before merge to main.

Screenshots alone never satisfy any line.

Future Lab experiments (F1) additionally record: creative purpose, technical feasibility, browser requirements, performance cost, accessibility limits, fallback, architecture, export requirements and real-world use cases. Speculative technology is labelled Experimental in the UI.

## 6. Sequencing

1. **Now (T1, during URC-01):** G1 engine (done, awaiting Agent 03). Specs for C1/C3 and L1 lesson list can be written without touching runtime files.
2. **After URC-01 (T2):** S1 rebase and acceptance first (largest existing investment), then G2 → G3 → C2 → M1, then P1 and I1. One batch at a time, each on its own branch with an ownership claim.
3. **After beta (T3):** I2, M2, X1, E1.
4. **Research (T4):** I3, S3, E2, WebGPU and spatial UI in Codely 2050.

## 7. Open decisions for the founder

- Whether Studio tools (S1) appear as one "Studio" entry or are folded into Creator's design panel. Recommendation: one Studio entry, reached from Creator and Brand Kits.
- Whether motion and type should persist inside the canonical project `designSystem` (needs an Agent 01 schema change, additive) or stay in Brand Kits only. Recommendation: Brand Kits first (G2), schema change only when G3 starts.
