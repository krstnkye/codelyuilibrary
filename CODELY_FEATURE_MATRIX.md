# Codely feature matrix

This is the shared implementation-status view. Product direction remains in `CODELY_MASTER_PLAN.md`; evidence and ownership live in the linked coordination files. Status means actual repository behavior, not planned capability.

Updated: 2026-12-11

| Capability | Status | Current evidence | Owner / next dependency |
|---|---|---|---|
| Member authentication and profiles | Functional | `server/auth.js`; protected app; fixed email; one-time name; avatar replacement | Agent 01 owns security contract; Agent 02 owns account UX |
| Paid access administration | Functional | Admin creation, 1–12 month access, renewal, expiry enforcement, disable/reset, search and 20-row paging | Shared workflow; backend changes Agent 01, UI changes Agent 02 |
| Codely UI catalog | Functional | 809 recipes pass lint; library, detail, discovery, collections and copy flows pass browser checks | Agent 02 |
| Generated runtime catalog | Needs reconciliation | `npm run check` reports 809 recipes/Knowledge Core records but `data/runtime-index.js` and 36 chunks still contain 329 | Agent 01 investigates Factory/runtime contract; Agent 02 must not hardcode either count |
| Sandboxed previews and Playground | Functional | `core/sandbox.js`; opaque-origin iframe; browser checks pass | Shared renderer; coordinate changes |
| Component export | Functional, bounded | HTML/CSS/JS, React, TSX, Next.js, Systeme.io and hand-written Tailwind where present | Agent 01 owns export contract; Agent 02 owns export UX |
| Canonical project configuration | Functional on Agent 01 branch | Schema v1 now covers pages, layouts, blocks, design systems, assets, dependencies, forms and funnels; additive local migration | Agent 01; contract in `docs/PLATFORM_ENGINE_CONTRACTS.md` |
| Account project persistence | Ready on Agent 01 branch | Tenant isolation, atomic storage, CSRF, optimistic revisions, restore/archive | Agent 01; Agent 02 integration pending authorized merge |
| Cross-device project sync | Not user-facing | Frontend remains on `codely-ws-v1`; no migration or sync UX | Agent 02 defines UX against Agent 01 project API |
| Website and funnel creator | Functional on Agent 02 branch | Three website kits, two funnel kits, canonical page/section editing, design directions, gradients, motion, responsive sandbox previews, unsaved-work recovery, local save/reopen and bounded exports | Agent 02; cloud sync and source export remain contract dependencies |
| Project Time Machine | Engine functional, creator UI partial | Scoped proposals, accept/reject, undo/redo, snapshots, server named revisions, restore, duplicate and conflict detection; creator exposes local undo and revision restore | Agent 01 engine; Agent 02 account-sync/conflict UX |
| Unified resource registry | Partial | Component, prompt and product registries exist separately | Agent 01 defines shared contract before Agent 02 consumers |
| Smart Block contract | Functional foundation | Versioned schema, typed properties, variants, dependencies, approved renderers and four working examples | Agent 01 contract; Agent 02 production visual definitions |
| Compatibility engine | Functional foundation | Actionable findings for composition, dependencies, assets, navigation, funnels, forms, layout and project types | Agent 01; expand only with supported adapters |
| Structured editing / Magic Edit foundation | Functional foundation | Scoped validated patches, before/after proposals, revision checks, accept/reject and recovery | Agent 01 engine; Agent 02 selection/review UX |
| Codely AI gateway | In progress | Provider-independent gateway, read-only tools, modes, memory and Knowledge Core; simulated-model checks pass | Agent 01; live provider evaluation still required |
| Codely Prompts | In progress | 40 reviewed prompts, search/detail/customization and AI read-only tools | Agent 02 product UX; Agent 01 registry/tool contract |
| Component Factory | Functional, incomplete QA | Validate/audit/export/scaffold and Knowledge Core sync work; provenance, screenshot and full accessibility gates remain | Agent 01 QA infrastructure; Agent 02 visual review |
| Canonical project export | Compiler functional, creator UX bounded | Canonical compiler produces multipage HTML/CSS/JS and deterministic Blueprint ZIP; creator currently downloads project JSON, tokens, `DESIGN.md`, and funnel specification | Agent 01 compiler; Agent 02 connects the reviewed source/Blueprint export UX |
| Funnel and form infrastructure | Functional local foundation | Three-page funnel validation/export; typed forms; no fake submission; authorized endpoint IDs are required for hosted mode | Agent 01 contract; hosted submission not implemented |
| Multi-tenant database | Not started | Current accounts/projects use protected atomic JSON files suitable for one Node instance | Agent 01; required before horizontal or team deployment |

Status changes require a commit, test evidence, and an update to `CODELY_PROGRESS.md`.
