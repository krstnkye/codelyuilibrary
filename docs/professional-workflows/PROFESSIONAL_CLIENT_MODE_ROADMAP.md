# Professional Client Mode Roadmap

## What exists (evaluated, not assumed)

| Capability | State |
| --- | --- |
| Client Workspace schema: brand profiles (colours, typography, personality, tone, motion), briefs (objectives, audiences, required pages, functional requirements, deliverables, acceptance criteria), approved assets with SHA-256, project references | Implemented in `core/client-workspace.js`; rejects secrets |
| Client Workspace API (`/api/client-workspaces`) | Implemented in `server/client-workspaces.js` |
| Professional Handoff ZIP (client workspace + linked project revision + files, SHA-256 manifest) | Implemented in `server/professional-handoff.js` |
| UI for any of the above | **None found** in `platform/*` on main or candidate dbb15f6 |
| Brief → plan | **New:** `Blueprint.fromClientBrief(brief, brand, scenario)` |

## Roadmap (creative-development scope only)

| Step | Delivers | Depends on |
| --- | --- | --- |
| C1 | Client Workspace screen: list clients, brand profile editor, brief form | Codex 02 UI after URC-01 |
| C2 | "Plan from brief" → blueprint with client acceptance criteria carried into constraints | C1 + Blueprint (done) |
| C3 | Design direction presentation: brand tokens applied to the chosen Creator kit, exported as a shareable static preview | Creator + Brand |
| C4 | Review round: per-page comments and a revision list tied to checklist items | Codex 01 storage |
| C5 | Handover: Professional Handoff ZIP + Agent Pack + blueprint documents | All three exist server-side; needs UI |

## Deliberately out of scope

Invoicing, payments, time tracking, CRM pipelines and contracts. They distract from creative development and conflict with the founder's no-pricing policy for Codely's own surfaces.
