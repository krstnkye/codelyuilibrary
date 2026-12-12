# Codely V1 agent ownership matrix

## Ownership rules

- **Agent 01:** backend, database, authentication, infrastructure, shared contracts and master integration.
- **Agent 02:** frontend functionality, truthful state presentation and backend-to-UI integration.
- **Agent 03:** independent QA, security and acceptance; does not redefine product contracts.
- **Claude Design:** visual consistency, navigation, onboarding and responsive design recommendations/implementation in coordinated frontend files.
- **Claude Creative:** resource quality, creative controls, motion and immersive experiences in authoritative recipe sources.

| ID | Affected module / source | Current implementation status | Required improvement | Priority | Dependencies | Responsible agent | Acceptance criteria | Conflict risk / coordination |
|---|---|---|---|---|---|---|---|---|
| OWN-001 | Identity/database — `server/auth.js`, persistence files | Agent 01 integration ongoing | Production PostgreSQL migration and account preservation. | P0 | Final database plan | Agent 01 | LCH-001 passes. | Agent 02 must not change auth schemas/routes. |
| OWN-002 | Project persistence — `server/projects.js`, `core/project-sync.js` | Validated candidate | Production repository, revisions and capability response. | P0 | PostgreSQL | Agent 01 | LCH-011 passes. | `core/project-sync.js` is shared; Agent 02 consumes, does not redesign. |
| OWN-003 | Shell/navigation — `platform/shell.js`, `platform.css` | Functional but overloaded | Task-led IA and responsive behavior. | P0 | Readiness/capability decisions | Agent 02 + Claude Design | LCH-004 passes. | High conflict: Agent 02 owns merge; Claude Design supplies coordinated patch/spec. |
| OWN-004 | Dashboard/Settings — `platform/workspace.js` | Local and stale truth copy | Storage/sync status UI. | P0 | Agent 01 capability/project summaries | Agent 02 | LCH-003 passes. | Shared file also contains Playground/projects; keep patch narrow. |
| OWN-005 | Account frontend — `platform/account.js` | Functional | Session/degraded/manual-review copy. | P0 | Agent 01 auth/entitlement response | Agent 02 | LCH-002 passes. | Agent 01 owns route/response; Agent 02 owns rendering only. |
| OWN-006 | Creator — `platform/creator.js` | Validated beta | Quality/Smart Blocks/export/sync presentation. | P0/P1 | Agent 01 canonical contracts | Agent 02 | LCH-010 passes. | High conflict with project integration; rebase after contract freeze. |
| OWN-007 | Registry/recipes — `data/recipes-*.js`, generated registry | 69 warnings, strong structural validation | Resource remediation and metadata. | P0 | Factory generation pipeline | Claude Creative; Agent 02 consumes | LCH-005/LCH-007 pass. | Never hand-edit generated registry; recipe source owner coordinates regeneration. |
| OWN-008 | Component UX — `platform/library.js`, `core/customize.js`, `app.js` | Functional/duplicated surfaces | One truthful preview/customize/export path and overlay semantics. | P0 | Registry/provenance/export | Agent 02 | LCH-006/LCH-008 pass. | `app.js` is legacy/shared; isolate changes and require Agent 03 regression. |
| OWN-009 | AI backend — `serve.js`, `server/ai-*`, `core/ai-contract.js` | Backend validated | Production policy/history contracts. | P1 | Owner provider/policy | Agent 01 | LCH-014 backend criteria. | Agent 02 must not implement a parallel gateway. |
| OWN-010 | AI frontend — `platform/studio.js`, `app.js` | Partial | Project-aware origin/progress/history/recovery UX. | P1 | OWN-009 | Agent 02 | LCH-014 passes. | Shared `app.js` with overlays/Ask Codely; semantic merge required. |
| OWN-011 | Agent Pack backend — `server/agent-pack.js` | Validated engine | Trusted generation/download interface. | P1 | Canonical compiler/project | Agent 01 | Archive contract remains deterministic and bounded. | No client-supplied registry or secret-bearing assets. |
| OWN-012 | Agent Pack/Vibe frontend | UI pending/partial | Inspection, eligibility, portable guidance and download. | P1 | OWN-011, Context Composer | Agent 02 | LCH-015/LCH-016 pass. | Do not claim native integrations. |
| OWN-013 | Brand Vault/client backend | Foundation validated | Production tenant persistence/assets/grants. | P1/P3 | DB/object storage/authorization | Agent 01 | LCH-013/LCH-020 backend criteria. | Agent 02 cannot add substitute local schema. |
| OWN-014 | Brand Vault/client frontend | Not implemented | Private profiles/project application; later client mode. | P1/P3 | OWN-013 | Agent 02 + Claude Design | LCH-013 then LCH-020 pass. | Hide until capability and authorization checks succeed. |
| OWN-015 | Creative systems/motion | Inline controls; named products incomplete | Project-aware design/gradient/motion quality. | P1/P2 | Canonical edit schema | Claude Creative + Agent 02 | LCH-017/LCH-019 pass. | Claude Creative owns source quality; Agent 02 owns UI/state integration. |
| OWN-016 | Public marketing/onboarding/legal UI | Incomplete public launch | Public routes, responsive design and accurate claims. | P0 | Routing, legal/data inventory | Claude Design + Agent 02 | LCH-022/LCH-024 pass. | `platform/studio.js` and shell shared; Agent 02 owns integration. |
| OWN-017 | Production infrastructure | Not authorized/complete in this task | Domain/TLS/secrets/backups/monitoring/rollback. | P0 | Founder approval | Agent 01 | LCH-027 passes. | No Agent 02/Claude deployment without authorization. |
| OWN-018 | Independent release acceptance | Current baseline strong; migration untested | Exact-commit functional/security/browser/archive validation. | P0 | Consolidated candidate | Agent 03 | LCH-028 passes with evidence. | QA fixes return to owning agent; Agent 03 does not create competing product logic. |

## Shared-file integration order

1. Agent 01 lands/finalizes backend contracts and publishes the exact candidate.
2. Agent 02 rebases narrowly scoped frontend integration work.
3. Claude Design/Creative patches are compared semantically and applied through Agent 02-owned frontend/recipe batches.
4. Agent 03 validates without weakening assertions.
5. Agent 01 alone integrates accepted commits into the authoritative recovery/master branch.
