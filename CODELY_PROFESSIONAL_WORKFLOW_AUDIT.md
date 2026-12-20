# Codely professional and vibe-coding workflow audit (Workstream 4)

Revision `9cc93dc`. Heuristic analysis only. Where a step relies on Codex browser evidence rather than Claude 02 observation, that is stated.

## 4.1 Component discovery → continue elsewhere

```mermaid
flowchart LR
A[Search / filter] --> B[Detail: description, tags, level]
B --> C[Framework tabs: HTML, React, TSX, Next.js, Tailwind, Systeme.io]
C --> D[Live preview 7 sizes, 3 backgrounds]
D --> E[Customize]
E --> F{Get code}
F -->|Copy| G[active file only ⚠ PX-02]
F -->|ZIP| H[all formats + README ✔, Tailwind ⚠ PX-11]
H --> I[Continue in IDE / page builder]
B --> J[Implementation brief → Prompts → paste into AI coding tool]
```
All steps work. Professionals will notice PX-02 and PX-11 straight away. Framework compatibility is explicit on the tabs and in the ZIP README (dependencies, install command, file placement).

## 4.2 Website creation: idea → inspiration → components → design system → project → export

```mermaid
flowchart LR
I[Idea] --> A[Design Atlas / Workflow Packs / 2050]
A -.no direct hand-off.-> C[Components]
C --> P[Add to project]
BK[Brand Kit] --> C
BK --> P
P --> X[Project export / Creator package]
CR[Create: website & funnel kits] --> X
```
Broken or manual connections:
1. Inspiration tools (Design Atlas, Workflow Packs, Codely 2050) don’t lead to components or Create. Atlas exports tokens and “Import to vault”, but a user can’t say “build with this”. (FE)
2. Two parallel project paths: Projects (component collections) and Create (complete kits). The difference isn’t explained on either page. Add one line to each empty state. (P2, Claude 02 copy → Codex 02)
3. Brand Kit → component variant works (observed on detail).

## 4.3 Client and agency

| Need | Supported today | Note |
|---|---|---|
| Brand customization per client | Brand Kits (multiple), active kit variant | ✔ |
| Project organization | Projects, Collections (browser-local) | Disclosed “on this device”. No cross-device sync yet |
| Reusable components | Collections, Favorites | ✔ |
| Professional client configuration / client preview links | **Not available in the UI** (backend foundation only) | Do not promise (PX-28) |
| Agent Pack | **Not available** (“In development” on About) | — |
| Development handoff | ZIP with README per format, Implementation brief prompt | ✔ for single components. Complete-project platform adapters planned |

## 4.4 Vibe coders / AI-assisted developers

| Capability | Status |
|---|---|
| Natural-language discovery | Hero and Components search accept sentences. Ranking is mostly good (IA report) |
| Prompt selection | Prompts library plus component-prefilled Implementation brief |
| Context retrieval | Brief includes the component. The Ask chat does not use page context (PX-03) |
| Code customization | Customize panel, AI Studio Remix |
| Development continuation package | Per-component ZIP + README. Agent Pack unavailable |
| Framework info | Tabs and README dependencies |

Is there enough context to continue in Cursor, Claude Code or a page builder? **Yes for single components** (ZIP README plus brief). **No for multi-page projects** until Agent Packs ship.

## Prioritized interoperability findings
1. PX-02 Copy after customization (P1)
2. PX-03 Ask chat ignores the current component (P1)
3. PX-11 Tailwind parity (P2)
4. Inspiration → components hand-off missing (FE)
5. Projects vs Create explanation (P2)
