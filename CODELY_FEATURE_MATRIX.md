# Codely feature matrix

This is the shared implementation-status view. Product direction remains in `CODELY_MASTER_PLAN.md`; evidence and ownership live in the linked coordination files. Status means actual repository behavior, not planned capability.

Updated: 2026-12-11

| Capability | Status | Current evidence | Owner / next dependency |
|---|---|---|---|
| Member authentication and profiles | Validated | `server/auth.js`; protected app; immutable email; one-time name; avatar replacement; authorization tests pass | Agent 01 owns security contract; Agent 02 owns account UX |
| Paid access administration | Validated | Admin creation, 1–12 month access, renewal, expiry enforcement, disable/reset, search, 20-row paging and responsive controls pass browser tests | Shared workflow; backend changes Agent 01, UI changes Agent 02 |
| Codely UI catalog | Validated | 809 recipe records pass lint; library, detail, discovery, collections and copy flows pass browser checks | Agent 02 |
| Generated runtime catalog | Validated foundation | Factory output now matches all 809 recipe records across 57 source chunks; drift checks compare generated IDs/counts/categories to the published recipe source | Agent 02 must claim `index.html` before replacing eager recipe loading with `runtime-loader.js` |
| Sandboxed previews and Playground | Validated | `core/sandbox.js`; opaque-origin iframe; CSP and browser checks pass | Shared renderer; coordinate changes |
| Component-level export | Validated, bounded | HTML/CSS/JS, React, TSX, Next.js, Systeme.io and hand-written Tailwind where present | Agent 01 owns export contract; Agent 02 owns export UX |
| Canonical project configuration | Validated on Agent 01 branch | Schema v1 covers pages, layouts, blocks, design systems, assets, dependencies, forms and funnels; legacy import is additive | Agent 01; contract in `docs/PLATFORM_ENGINE_CONTRACTS.md` |
| Account project persistence | Validated on Agent 01 branch | Tenant isolation, atomic storage, CSRF, optimistic revisions, restore, duplicate and archive | Agent 01; Agent 02 integration requires an authorized merge |
| Cross-device project sync | Blocked | Frontend remains on `codely-ws-v1`; no opt-in sync or conflict UI exists, and no Agent 02 handoff is visible | Agent 02 must define and own the UX against the existing project API |
| Project Time Machine | Implemented, UI pending | Scoped proposals, accept/reject, undo/redo, snapshots, server named revisions, restore, duplicate and conflict detection | Agent 01 engine; Agent 02 integration/autosave UX |
| Unified approved resource registry | Validated foundation | 947 approved resources connect 809 recipes, 40 prompts, product/docs records, four Smart Blocks, kits, design assets and valid Codely 2050 resources | Agent 01 registry; Agent 02 consumes stable IDs and relations |
| Smart Block contract | Validated foundation | Versioned schema, typed properties, variants, dependencies, approved renderers and four working definitions | Agent 01 contract; Agent 02 production visual definitions |
| Compatibility engine | Validated foundation | Actionable findings cover composition, dependencies, assets, navigation, funnels, forms, layout and project types | Agent 01; expand only with supported adapters |
| Structured editing / Magic Edit foundation | Validated foundation | Scoped validated patches, before/after proposals, revision checks, accept/reject and recovery | Agent 01 engine; Agent 02 selection/review UX |
| Project Brain | Validated engine, UI pending | Owner-only bounded context persists with revisions, restore and duplicate; secrets are rejected; authorized context reaches AI | Agent 01 contract; Agent 02 context editing/deletion UX |
| Codely AI gateway | Partial | Provider-independent gateway, read-only tools, modes, Project Brain and approved-resource retrieval pass offline/simulated checks | Live provider evaluation is blocked until the owner configures a key |
| Codely Prompts | Validated portable workflow | 42 reviewed prompts; bounded project/component context; concise/comprehensive previews; copy and real Markdown download work without hosted AI | Agent 02 product UX; complete Agent Pack generation remains an open Agent 01 contract |
| Component Factory | Partial | Validate/audit/export/scaffold, synchronized runtime output, Knowledge sync and a 2,000-record performance budget work; provenance, screenshot, browser matrix and full accessibility publication gates remain | Agent 01 QA infrastructure; Agent 02 visual review |
| Canonical project export | Validated for standalone/Blueprint | Multipage HTML/CSS/JS, JSON, tokens, DESIGN.md, dependency disclosure and deterministic Blueprint ZIP pass independent serving tests | Agent 01 adapter; Agent 02 export UX |
| Complete-project platform adapters | Planned | WordPress, GoHighLevel, Systeme.io and framework support is not implemented or verified for canonical multipage projects | Build only against current official platform constraints; no compatibility claims yet |
| Project Quality Engine | Validated foundation | Deterministic pre-export checks cover compatibility, links, required files, headings, labels, declared contrast, reduced motion and overflow risk with measured/heuristic labels | Agent 01 contract; Agent 02 quality-results UI |
| Funnel and form infrastructure | Partial | Three-page funnel validation/export and typed display-only forms work; no fake submission; endpoint IDs require authorization | Hosted submissions, leads, retention and spam controls remain planned |
| Multi-tenant database | Planned | Protected atomic JSON files are suitable for the current single Node instance | Required before horizontal scaling, team collaboration or production lead storage |
| Project recovery | Validated local creator layer | Creator exposes undo/redo, saved revisions, refresh/restart recovery for unsaved work and explicit discard; canonical account sync remains separate | Agent 02 local UX; Agent 01 owns account sync/revision contract |
| Website and funnel creator | Validated local workflow | Three website kits, two funnel kits, page/section editing, design directions, gradients, motion, responsive previews, local save/reopen and bounded exports | Agent 02; account sync and canonical compiler connection next |
| About / founder story | Validated | Approved Kristine Danan / Socials by Tine identity, fellow-creator story, mission, vision, struggles/solutions, values, Codely Promise, original plus AI-assisted audiences, and a truthful ecosystem status | Agent 02; links, three themes and 360px layout pass browser checks; no private account data rendered |
| Professional client and agency workspace | Validated backend foundation; UI pending | Schema-v1 owner workspaces, reusable Brand Vault profiles/briefs, exact project links, hashed expiring/revocable preview grants, revision-bound feedback/approvals and truthful handoff ZIP pass isolation and workflow tests | Agent 01 contract at `docs/CLIENT_WORKSPACE_CONTRACTS.md`; Agent 02 builds the private owner and client-review UI without parallel persistence |
| Agent 02 transfer and recovery package | Validated checkpoint | Sanitized source, cumulative branch patch, manifest, frontend contracts and handoff are generated from the isolated `9657a14` baseline after 96 unit/server tests, repository validation and the complete browser suite | Agent 02; refresh artifacts after each validated frontend batch |

Status changes require a commit, test evidence, and an update to `CODELY_PROGRESS.md`.
