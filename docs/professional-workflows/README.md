# Professional workflows — Claude 02 (2026-12-20)

Branch `claude/claude02-professional-workflows`, based on `main` b5ad3e8. Isolated from URC-01: only new files plus one claim row in `CODELY_TASK_OWNERSHIP.md`. No shared runtime file (`app.js`, `platform/*`, `core/creator.js`, `core/project-compiler.js`, `server/*`, recipes) is modified.

## What is implemented on this branch (working software, tested)

| Item | Files | Evidence |
| --- | --- | --- |
| Project Blueprint engine: idea or client brief → 16-section blueprint with delivery status per feature, real component IDs, implementation sequence with acceptance criteria | `core/project-blueprint.js` | `tests/project-blueprint.test.js` (9 tests) |
| Planning package (README, BLUEPRINT, blueprint.json, checklist, AGENTS, RECOVERY) combined with the **existing Codex 01 Agent Pack** (`server/agent-pack.js`) for the compiled site; refuses secrets | `core/project-blueprint.js`, `tools/professional-workflows/build-package.js` | same tests; sample packages in `evidence/sample-packages/` |
| Scenario probe: all 12 professional scenarios through idea → blueprint → Creator export → plain-host render | `tools/professional-workflows/scenario-probe.js` | `evidence/scenario-readiness.md` |
| Plain-host portability check (any exported site or kit, 320/390/1440px, external requests blocked) | `tools/professional-workflows/portability-check.js` | `evidence/portability-*.json` |
| Flagship starter kit: SaaS app shell (dashboard, states, settings, sign-in) | `starter-kits/saas-app-shell/` | `tests/starter-kits.test.js` (4 tests), 9/9 render checks, 13/13 interaction checks, screenshots |
| Component maturity scorer (M0–M4 framework) | `tools/quality/component-maturity.js` | `evidence/component-maturity-*.md` |

Division of labour with existing work: the **Blueprint** plans before anything is built; Codex 01's **Agent Pack** documents a compiled project; **Professional Handoff** wraps a client workspace. This branch connects them and does not duplicate them.

The blueprint engine is **not yet wired into the app UI**. Doing so touches `platform/creator.js` and the Create route, which Codex 02 owns during URC-01. See PW-03.

## Strategy documents

1. [Professional Workflow Readiness Matrix](PROFESSIONAL_WORKFLOW_READINESS_MATRIX.md)
2. [Flagship Starter Kit Strategy](FLAGSHIP_STARTER_KIT_STRATEGY.md)
3. [Intelligent Project Blueprint Architecture](INTELLIGENT_PROJECT_BLUEPRINT_ARCHITECTURE.md)
4. [Advanced Vibe Coding Workflow](ADVANCED_VIBE_CODING_WORKFLOW.md)
5. [Professional Client Mode Roadmap](PROFESSIONAL_CLIENT_MODE_ROADMAP.md)
6. [Project Portability Standards](PROJECT_PORTABILITY_STANDARDS.md)
7. [Component Quality Maturity Framework](COMPONENT_QUALITY_MATURITY_FRAMEWORK.md)
8. [Creative Innovation Roadmap](CREATIVE_INNOVATION_ROADMAP.md) — workflow delta to the canonical `INNOVATION_ROADMAP.md` (branch claude/claude02-innovation-roadmap)
9. [Competitive Differentiation Strategy](COMPETITIVE_DIFFERENTIATION_STRATEGY.md)
10. [Product Education and Discoverability Plan](PRODUCT_EDUCATION_DISCOVERABILITY_PLAN.md)

## Findings register (PW)

Owners follow the existing split: Codex 02 frontend/integration, Codex 01 backend, Codex 03 acceptance, Claude 01 components, Claude 02 product experience. Nothing below is fixed in shared files by this branch.

| ID | Pri | Finding (measured) | Proposed owner | When |
| --- | --- | --- | --- | --- |
| PW-01 | P1 | Creator puts the setup "objective" into hero body copy for all 5 kits, so planning text ships on the site (8 of 8 kit-backed scenarios; scenario probe). Matches the URC-01 Create gate. | Codex 02 | URC-01 |
| PW-02 | P2 | The in-app Creator export has no README or agent instructions, and its `blueprint.json` is a page manifest, not a plan. The server Agent Pack (`server/agent-pack.js`, 17 docs) already solves this and works with Creator projects (verified here: quality ok, 30 files), but has no route or UI. | Codex 01 route, Codex 02 UI | after URC-01 |
| PW-03 | P2 | Blueprint product page is a scaffold. Engine now exists on this branch; UI wiring pending. | Codex 02 | after URC-01 |
| PW-04 | P2 | Client Workspace API, schema and Professional Handoff ZIP (`server/client-workspaces.js`, `server/professional-handoff.js`) exist with no UI. Adapter `fromClientBrief` added here. | Codex 02 / Codex 01 | after URC-01 |
| PW-05 | P3 | "Workflow packs" are described as starter kits but contain only tokens, a gradient and a motion profile. | Founder naming decision | anytime |
| PW-06 | P2 | Whole-project export is static HTML only; framework exports exist per component (React, TSX, Next.js, Tailwind, Systeme). Copy must not imply project-level framework export. | Claude 02 copy, Codex 02 | anytime |
| PW-07 | P2 | Registry metadata: 0/2,186 have a customization schema or related components, 1,685 unclassified style, 937 no selector, 777 fewer than 4 tags. Hurts search and recommendations. | Claude 01 | after URC-01 |
| PW-08 | P1 | Automated a11y heuristics raise 43 blocking findings (26 remove focus outline with no focus style, 8 unlabelled fields, 7 animations without reduced-motion, 2 nameless buttons). List in the maturity report. Needs manual confirmation. | Claude 01, accepted by Codex 03 | after URC-01 |
| PW-09 | P3 | 553 components use unscoped `document.querySelector` JS; two instances on one page may collide. | Claude 01 | backlog |
| PW-10 | P2 | E-commerce, education, brand experience and Codely 2050 have no Creator kit: per-component only. | Roadmap | Phase D+ |
| PW-11 | P2 | Codely 2050 experiences are prompts and blueprints with no exportable site. | Creative roadmap | Phase E |

## Founder decisions needed (only these)

1. Approve "Style packs" as the name for the current workflow packs (PW-05) so "starter kit" means a complete project kit.
2. Approve the second and third flagship kits (proposed: Service business with booking, E-commerce catalog) before they are built.

## Verify

```bash
node --test tests/project-blueprint.test.js tests/starter-kits.test.js
node tools/professional-workflows/portability-check.js starter-kits/saas-app-shell
node tools/professional-workflows/starter-kit-interactions.js
node tools/professional-workflows/scenario-probe.js /tmp/probe --registry <checkout with 2,186 IDs>
node tools/quality/component-maturity.js <checkout> --md /tmp/maturity.md
```
