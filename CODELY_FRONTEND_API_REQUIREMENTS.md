# Codely frontend API requirements

**Baseline:** `36eead418027e473573005b5e1c67e7e112e77a8`
**Ownership:** frontend requirements only. Agent 01 owns backend schemas, persistence, security and migrations. These requirements do not authorize a competing service.

## Existing contracts to preserve

| Contract | Current source | Frontend dependency |
|---|---|---|
| Session/auth/profile/admin | `server/auth.js`, `platform/account.js` | Cookie session, CSRF from `GET /api/auth/session`, stable error codes, role/access state. |
| Account projects | `server/projects.js`, `core/project-sync.js` | Explicit create/list/get/save, base revision conflict, owner verification and duplicate recovery. |
| AI provider | `serve.js`, `server/ai-provider.js`, `core/agent-client.js` | Real configured/unconfigured status, provider errors, cancellation/streaming where supported. |
| Client workspace foundations | `server/client-workspaces.js`, integration contracts | Must remain private/role-scoped; do not expose UI until authorization is validated. |

## Required frontend-facing contracts

| ID | Affected module / source | Current behavior | Expected API behavior | Severity | Backend dependency/contract | Priority |
|---|---|---|---|---|---|---|
| A-001 | Global shell/account — `platform/shell.js`, `platform/account.js` | Session is fetched on entry; expired/degraded states are not unified. | `GET /api/auth/session` returns stable `authenticated`, `user`, `expiresAt`, `permissions`, `csrfToken`; 401 includes `code: session_expired`. | High | Identity/session service | P0 (F-010) |
| A-002 | Settings/Dashboard/Creator | UI cannot summarize which persistence capabilities are live. | `GET /api/capabilities` (or documented equivalent) returns versioned booleans for accountProjects, workspaceSync, forms, AI, sharing, billing and adapters. | High | Capability registry owned by Agent 01 | P0 (F-001/F-006) |
| A-003 | Canonical project index | Generic local projects and Creator account projects are separate. | Versioned project summary schema: `id`, `ownerId`, `type`, `title`, `revision`, `updatedAt`, `storageScope`, `syncState`, `capabilities`; cursor pagination. | Critical | Canonical project repository/schema | P0 (F-005) |
| A-004 | Workspace records | Favorites, collections, brand kits and preferences are local only. | Account-scoped versioned workspace endpoints or one atomic workspace document with ETag/baseRevision, conflict response and per-record tombstones. | Critical | Centralized workspace persistence | P1 (F-008) |
| A-005 | Sync/status UX | Local UI has no authoritative last sync/freshness. | Mutations return `revision`, `updatedAt`, `serverTime`; conflicts return `409`, current metadata and a safe duplicate token/path. | High | Revision/conflict contract | P0 (F-016) |
| A-006 | Resource discovery/readiness | Registry lacks sufficient launch evidence per resource. | Resource record includes `sourceId`, `variantId`, `status`, `reviewedAt`, `frameworks`, `platformSupport`, `motion`, `reducedMotion`, `dependencies`, `dataMode`, `exportTargets`, `validationEvidence`. | High | Knowledge/registry schema | P0 (F-004/F-018) |
| A-007 | Compatibility UI | Platform pages are manual guides but labels can imply integration. | Compatibility response has enum `native`, `adapter`, `manual`, `source-only`, `unsupported`, plus evidence/version/limitations. | High | Compatibility engine | P0 (F-006) |
| A-008 | AI conversations/generations | History and memory are browser-local. | Project-scoped CRUD with user-controlled retention, search/rename/delete, provenance, model/provider, usage, tool events, cancellation and no credential exposure. | High | AI history/memory service | P1 (F-009) |
| A-009 | AI generation progress | Local/provider states vary by surface. | Stream/event schema: `queued`, `retrieving`, `tool`, `generating`, `validating`, `ready`, `cancelled`, `failed`; every terminal state includes recoverability and request ID. | Medium | AI gateway | P1 |
| A-010 | Account entitlements | Access duration exists; no verified billing state. | Read-only entitlement record (`status`, `accessUntil`, `source`, `updatedAt`); billing fields absent unless provider-verified. | High | Entitlement service | P0 copy, P2 backend (F-011) |
| A-011 | Assets/Brand Vault | Brand logos are base64 in local JSON. | Private upload initiation/finalization, MIME/size validation, object ID, owner, accessible rendition and deletion; never return storage credentials. | High | Private asset storage | P1 (F-012) |
| A-012 | Share links | Current links embed code/IDs and are not server shares. | Optional signed share endpoint returns opaque, expiring, revocable token with explicit scope and no private data by default. | Critical | Authorized preview/share service | Post-V1 (F-007) |
| A-013 | Form submissions | Creator preview forms are disabled. | Project/form-scoped POST with schema validation, consent metadata, spam/rate controls, delivery status and owner-only retrieval. | Critical | Form/lead service | Post-V1 |
| A-014 | Activity/notifications | No centralized feed exists. | Append-only owner-scoped events and notification preferences/read state; never synthesize events. | Medium | Event/notification service | Post-V1 |
| A-015 | Health/connectivity | UI infers failures independently. | Authenticated-safe health/capability response with no secrets; service-specific availability and retry-after. | Medium | Operational health contract | P1 (F-010) |
| A-016 | Client/professional workspace | Backend foundation exists; complete UI is intentionally absent. | Tenant-scoped clients, briefs, revisions, comments, approvals and deliverables with explicit roles and audit history. | Critical | Client workspace authorization/services | Post-V1 |
| A-017 | Export manifest | Some output requires asset replacement or unsupported services. | Every archive includes machine-readable manifest: source/variant, files, dependencies, assets, unsupported capabilities, target compatibility and generation revision. | High | Canonical compiler/export engine | P0 beta gate (F-012) |
| A-018 | Preferences/onboarding | Theme/motion/intro are local. | Optional account preference record with independent version, while local preference remains the immediate fallback. | Low | Preferences service | P2 (F-013) |

## Common response requirements

All new account APIs should provide:

- authenticated owner/tenant authorization on every object;
- stable machine-readable error codes plus safe user messages;
- request IDs for support without leaking sensitive internals;
- schema/version markers and backward-compatible migrations;
- UTC timestamps and explicit revision/ETag semantics;
- bounded pagination and input sizes;
- idempotency for retryable creates/saves;
- `409` conflict responses that preserve both revisions;
- `429` with `Retry-After` for rate limits;
- no provider keys, raw credentials or cross-account identifiers in browser payloads.

## Frontend state mapping

| API outcome | Required UI state |
|---|---|
| 200/201 with new revision | “Saved to account” with timestamp and destination. |
| Offline/network failure | Preserve local draft; show Offline and Retry. |
| 401 `session_expired` | Preserve local work; re-authenticate; retry only after confirmation. |
| 403 | Permission-denied state without disclosing object contents. |
| 404 | Missing/deleted state with return-to-projects action. |
| 409 | Conflict comparison, keep local, use account version, or duplicate local draft. |
| 413 | Explain size/asset limit before discarding anything. |
| 429 | Show bounded wait and do not loop automatically. |
| 5xx/degraded | Keep local copy, show request ID and safe retry. |

## Integration acceptance criteria

1. Two synthetic accounts cannot list, fetch, mutate, preview or export each other's records.
2. Refresh/restart preserves confirmed account records and local recovery drafts.
3. A late response never overwrites a newer local or server revision.
4. Settings and Dashboard derive capability copy from the same contract.
5. Export manifest matches the previewed resource, variant, customization and dependencies.
6. No UI reports “saved,” “synced,” “shared,” “public,” “verified” or “connected” before the corresponding response is confirmed.
