# Codely real-data UI matrix

**Baseline:** `36eead418027e473573005b5e1c67e7e112e77a8`
**Purpose:** distinguish real account/application data, browser-local records, deterministic demonstrations and unimplemented cloud data. Finding IDs refer to `CODELY_FRONTEND_FUNCTIONALITY_AUDIT.md`.

**Correction status:** `7b1f415` now labels Settings/Dashboard workspace values as “On this device,” renders the authenticated account from the real session, and distinguishes explicit Creator account copies from unavailable whole-workspace sync. Centralized statistics remain unavailable and are not fabricated.

## Data ownership and persistence matrix

| ID | Affected module / source | Data shown now and current behavior | Expected behavior | Severity | Required backend/API dependency | Priority |
|---|---|---|---|---|---|---|
| D-001 | Account/profile — `platform/account.js`, `server/auth.js` | **Real server data:** session user, role, name, email, avatar, access duration and password state. | Retain as authoritative identity; migrate storage without changing the frontend contract. | High | Identity/profile service, CSRF/session contract | P0 preserve |
| D-002 | Admin users — `platform/account.js`, `server/auth.js` | **Real server data:** user/access-request records and administrative actions. | Tenant-safe, paginated database queries with audit events. | Critical | Agent 01 identity repository and admin audit log | P0 |
| D-003 | Dashboard counts — `platform/workspace.js`, `core/store.js` | **Real device-local data:** projects, collections, favorites, brand kits and AI results. Counts are not dummy statistics. | Label the storage scope beside each count and merge only through an approved workspace contract. | High | Workspace summary API | P1 (F-001/F-008) |
| D-004 | Generic Projects — `platform/workspace.js`, `core/store.js` | **Device-local records:** component items and version snapshots in localStorage. | Account ownership, versioning, conflict resolution and local recovery under a canonical project model. | High | Versioned workspace/project API | P1 (F-005/F-008) |
| D-005 | Creator projects — `platform/creator.js`, `core/project-sync.js`, `server/projects.js` | **Hybrid:** local project/recovery records plus explicit account project copies. No background sync. | Preserve local-first recovery; add explicit sync state and cross-device list through the existing project API. | High | Existing `/api/projects`; centralized repository migration | P0 preserve (F-001) |
| D-006 | Favorites — `platform/workspace.js`, `core/store.js` | **Device-local:** actual starred registry IDs. | Account-scoped favorite mutations with local optimistic cache and revision. | Medium | `/api/workspace/favorites` or approved equivalent | P1 (F-008) |
| D-007 | Collections — `platform/workspace.js`, `core/store.js` | **Device-local:** actual registry IDs, names and descriptions. A “public” bit is only local. | Account collections; separate durable, authorized sharing from URL-copy behavior. | High | Collection API plus authorized share-link service | P1 (F-007/F-008) |
| D-008 | Brand kits — `platform/workspace.js`, `core/store.js` | **Device-local:** palette, typography, radius and embedded base64 logo. | Account Brand Vault with asset references, ownership and project application history. | High | Brand profile API and private asset storage | P1 (F-008/F-012) |
| D-009 | Playground draft — `platform/workspace.js` | **Device-local:** one browser draft with automatic local persistence. | Project-scoped draft IDs, freshness and optional explicit account save; never silently replace newer work. | Medium | Project draft/revision API | P1 (F-016) |
| D-010 | AI Studio results — `platform/studio.js`, `core/store.js` | **Device-local:** deterministic/provider results saved in local history. Provider status is real. | Durable project-scoped generation records with provenance, usage and delete/export controls. | High | AI generation/history API | P1 (F-009) |
| D-011 | Ask Codely memory — `core/agent-memory.js`, `app.js` | **Device-local:** browser memory; UI states this. | User-controlled local/account memory, retention window and context visibility. | Medium | Conversation/memory API and retention policy | P1 (F-009) |
| D-012 | Theme, motion, intro and sound — `platform/workspace.js`, `lab.js` | **Device-local preferences.** They are not cross-device account preferences. | Keep local for instant boot; optionally sync explicit user preferences. | Low | Preferences API | P2 |
| D-013 | Pricing/subscription — `platform/studio.js`, `platform/account.js`, `server/auth.js` | **Mixed:** future prices are not invented; access duration is real admin data. Payment matching and billing are not connected. | Present manual access/entitlement truth; only show invoices/plans after verified billing integration. | High | Entitlement read model; billing provider only if later authorized | P0 copy (F-011) |
| D-014 | Recent activity — `app.js`, `core/store.js` | **Device-local:** recently used recipes and actual local actions. There is no centralized activity feed. | Call it “recently used on this device”; add account activity only from real events. | Medium | Activity/event API | P2 |
| D-015 | Notifications | **Not implemented as application data.** Notification panels in the registry are component demonstrations only. | Do not expose an application notification center until real user events exist. | Medium | Notification/event service | Defer (F-015) |
| D-016 | Recipe checkout/chat/social content — `data/recipes-*.js` | **Demonstration only:** fictional names, messages, totals and activity. Some demos explicitly state “demo.” | Consistent example-data badge; never copy demo records into account dashboards. | Medium | Registry `dataMode: example` metadata | P1 (F-015) |
| D-017 | Share links — `platform/workspace.js` | **URL-embedded data:** project code is encoded in the URL; collection links include registry IDs. Nothing is uploaded. | Explain payload, access and privacy before copy; use expiring server tokens only for authorized sharing. | High | Optional signed share-link API | P1 (F-007) |
| D-018 | Client/professional data — `server/client-workspaces.js`, `core/client-workspace.js` | **Backend foundation only:** no complete frontend client, feedback or approval dataset. | Private tenant-scoped records with explicit roles before exposing the workspace. | Critical | Client workspace authorization/data contracts | Hide until validated |
| D-019 | Form leads — `core/creator.js`, `platform/creator.js` | **Not stored or submitted:** preview forms are disabled and visibly disclose the missing integration. | Connect only through authorized form endpoints with consent, validation and submission status. | High | Form/lead submission API | Beta limitation |
| D-020 | Component verification/readiness — registry/factory | **Build metadata:** structural validation is real; “production-ready” is not proven individually for every recipe. | Store verification scope/date/export targets/a11y status per resource. | High | Resource evidence/provenance schema | P0 (F-004/F-018) |

## Hardcoded data disposition

| Data | Location | Disposition |
|---|---|---|
| Approved founder identity and company story | About page in `platform/studio.js` | Legitimate editorial content; retain. |
| Component names, descriptions, tags and implementation source | `data/recipes-*.js`, generated registry | Legitimate catalog data; add readiness/provenance metadata. |
| Fictional people, prices, notifications, charts and metrics | Individual component recipes | Legitimate examples only; label in preview/export documentation. |
| Dashboard counts | `platform/workspace.js` | Not hardcoded; derived from local store. |
| User identity/account dates | `/api/auth/*` | Not hardcoded; real account records. |
| Payment/subscription confirmation | Access request copy/admin process | Manual process, not a billing integration; revise language. |

## Real-data launch rule

A value may appear as application data only when the UI can identify its source, owner, freshness, persistence scope and failure state. Example content must remain inside a visibly labeled preview. “Saved,” “shared,” “synced,” “public” and “verified” must each correspond to an implemented, testable state transition.
