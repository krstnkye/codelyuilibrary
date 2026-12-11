# Codely platform core checkpoint

Updated: 2026-12-10
Branch: `codex/codely-platform-core`
Owner: Development Agent 01 (systems engineering)

## Completed infrastructure

- Canonical, versioned project configuration in `core/project.js` with a matching JSON Schema in `schemas/project.schema.json`.
- Tenant-isolated server persistence in `.data/projects.json` using atomic file replacement. The file remains behind the existing static-file deny rules.
- Optimistic concurrency through a required `baseRevision`; stale saves return `409 revision_conflict` instead of overwriting newer work.
- Bounded project history (30 prior revisions), revision restoration, and non-destructive archiving.
- Authenticated project endpoints using the existing member session and CSRF boundary.
- Validation for duplicate IDs, size limits, JSON-only configuration fields, and prototype-pollution keys.
- Milestone 2 universal engine slice: additive project migration, Smart Block registry/schema, compatibility findings, structured edits and recovery, funnel/form validation, and deterministic standalone/Blueprint compilation.

The existing frontend still uses `core/store.js` and `codely-ws-v1`. This work deliberately does not switch or migrate the UI while Agent 02 is changing user-facing products. No local project is deleted or overwritten.

## Stable project contract for Agent 02

`core/project.js` is a UMD module. In Node use `require('./core/project.js')`; in the browser, load it before the product modules that need it and use `window.CodelyProject`.

The public project configuration contains:

```text
schemaVersion: 1
name, description, type, visibility
pages[]
  id, name, slug, settings
  blocks[]
    id, resourceId, kind
    content, customization, responsive, motion
    dependencies[]
designSystem
assets[]
dependencies[]
settings
```

Project `type` is one of `website`, `funnel`, `application`, `design-system`, or `blueprint`. Visibility is `private` or `link`. IDs are stable strings containing letters, numbers, underscores, and hyphens. Product-specific data belongs in the JSON-only `settings` objects until a reviewed schema version adds a first-class field.

Use `CodelyProject.normalize(value)` before sending a project. It returns a clean configuration or throws `ProjectValidationError`. `CodelyProject.validate(value)` returns `{ok, value, errors}` for forms that should not throw.

Server response envelope:

```json
{
  "project": {
    "id": "server-owned UUID",
    "revision": 1,
    "archived": false,
    "createdAt": "ISO timestamp",
    "updatedAt": "ISO timestamp",
    "project": { "schemaVersion": 1 }
  }
}
```

Ownership is derived from the authenticated session. Clients must never send or trust an `ownerId`.

## Available APIs

All routes require a current member session. Every write also requires the same `Origin` and `X-CSRF-Token` used by the existing account API.

| Method | Route | Body / result |
|---|---|---|
| `GET` | `/api/projects` | Active project summaries for the signed-in user. Add `?archived=1` to include archived projects. |
| `POST` | `/api/projects` | `{project}`; creates revision 1. A bare project configuration is also accepted. |
| `GET` | `/api/projects/:id` | Full current project envelope. Cross-tenant IDs return the same 404 as missing IDs. |
| `POST` | `/api/projects/:id/save` | `{baseRevision, project, label?}`; checkpoints the old state and saves the next revision. |
| `GET` | `/api/projects/:id/history` | Revision metadata without duplicating full project bodies. |
| `POST` | `/api/projects/:id/restore` | `{baseRevision, revision}`; restores an available historical snapshot as a new revision. |
| `POST` | `/api/projects/:id/duplicate` | `{baseRevision, name?}`; creates an owned copy with a new ID at revision 1. |
| `POST` | `/api/projects/:id/archive` | `{baseRevision}`; non-destructive removal from the active list. |
| `POST` | `/api/projects/:id/unarchive` | `{baseRevision}`; restores an archived project to the active list. |

Important errors:

- `400 invalid_project` — schema or size validation failed; `field` may identify the input.
- `403 csrf` — reload the session token before retrying.
- `404` — missing project, unavailable old revision, or a project owned by a different user.
- `409 revision_conflict` — reload; `currentRevision` reports the server revision.
- `409 project_archived` — unarchive before saving.

### Integration sequence for Agent 02

1. Keep `codely-ws-v1` as the offline/local source until the user explicitly enables account sync.
2. Add `core/project.js` to `index.html` in the core-module section.
3. Map each local project to schema version 1 without changing its existing local ID or versions.
4. Create the server copy, store its server `id` and `revision` as sync metadata, and continue local autosave.
5. Send `baseRevision` on every remote save. On `revision_conflict`, show a choice to reload or duplicate; never silently overwrite.
6. Imports remain additive. Archiving requires the existing confirmation-dialog convention.

## Files modified

- `core/project.js`
- `core/smart-block.js`
- `core/compatibility.js`
- `core/project-state.js`
- `core/project-compiler.js`
- `schemas/project.schema.json`
- `schemas/smart-block.schema.json`
- `examples/platform-engine-example.js`
- `server/project-store.js`
- `server/projects.js`
- `server/auth.js`
- `serve.js`
- `tests/projects.test.js`
- `tests/platform-engines.test.js`
- `tests/server.test.js`
- `tests/e2e.js`
- `CODELY_ARCHITECTURE.md`
- `docs/PLATFORM_CORE_CHECKPOINT.md`

## Test results

- `npm run lint`: passing (170 JavaScript files and 809 recipes).
- `npm test`: passing (76 unit, server and engine tests).
- `npm run check`: passing (Factory, runtime, ecosystem, development-server security, and Knowledge Core checks).
- `npm run e2e`: passing (all existing authenticated app, account/admin, project, AI, theme, responsive, accessibility-navigation, and sandbox browser checks).
- Independent export browser check: passing (multipage render, gradient and no-submit form behavior outside the Codely editor).

## Known limitations

- This is a single-node JSON persistence adapter, suitable for the current server. Horizontal deployment needs a transactional database implementation behind the same contract.
- The frontend is not yet connected, so this adds no cloud-sync claim to the UI.
- Revision history is bounded to 30 prior states; asset binaries should eventually move to object storage and remain referenced by ID.
- The canonical project compiler currently supports standalone HTML/Blueprint output only. Complete-project React/Next.js adapters are not claimed.
- Hosted form submission, lead retention, collaborative editing and frontend sync/autosave remain unimplemented.

## Tasks currently owned

- Agent 01: server project persistence, project schema, security boundary, revision contract, backend tests.
- Agent 02: product UI, local-to-account sync UX, block editing experiences, visual design. Agent 02 should not edit `.data/projects.json` directly.

## Next development priorities

1. Add an additive local-to-account sync adapter using this API after Agent 02 confirms the UI integration point.
2. Define and validate the shared resource and Smart Block records referenced by `resourceId`.
3. Add export adapters that consume the canonical project configuration and prove deterministic HTML/CSS/JS and Blueprint output.
4. Move the persistence adapter to a migration-capable database before multi-instance hosting or team collaboration.

## 2026-12-11 product-readiness continuation

- Added `core/quality.js` as the shared deterministic pre-export gate for canonical website and funnel projects.
- Repaired the reference website and funnel so every exported page has exactly one level-one heading.
- Added regression coverage for missing export files, broken internal links, missing form labels, heading failures, likely mobile overflow and unsupported complete-project adapters.
- Exact continuation: Agent 02 should consume this report contract in the canonical project export review. Agent 01 should next reconcile the generated runtime catalog unless Agent 02 publishes a higher-priority backend dependency.

## 2026-12-11 Factory/runtime continuation

- Reconciled `data/component-registry.json`, `data/component-inventory.csv`, `data/runtime-index.js` and 57 category chunks with all 809 current recipe records.
- Strengthened `npm run runtime:check` so a self-consistent but stale generated package fails when its IDs, counts or categories drift from the editable recipe source.
- Added a synthetic 2,000-record registry build and 50-query performance budget.
- Lazy runtime startup is not yet claimed: `index.html` still loads recipe files directly and remains an Agent 02/shared-entry-point integration task.

## 2026-12-11 Milestone 5 client foundation

- Added schema-v1 client workspaces, reusable Brand Vault profiles, structured creative briefs and exact canonical project-revision links.
- Added owner-derived atomic persistence with optimistic revisions, audit records and two-tenant isolation.
- Added hashed, expiring and revocable preview grants with a read-only CSP renderer, bounded feedback, immutable approval events and public-write rate limiting.
- Added professional handoff ZIPs with brand/brief/approval/quality/setup/limitation documents and a hashed manifest that distinguishes source from specifications.
- Validation: lint 209/809; 96 tests; repository/Knowledge checks; full browser suite. The synthetic first workflow covers workspace, brand, brief, project application, revision, preview, feedback, approval, handoff and revocation.
- Exact continuation: Agent 02 consumes `docs/CLIENT_WORKSPACE_CONTRACTS.md` for a private owner-only workspace. Deployable handoff source remains blocked until Creator kit blocks use approved Smart Blocks and the canonical compiler.
