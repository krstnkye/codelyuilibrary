# Codely persistence inventory

Date: 2026-12-12
Inspected source: `36eead418027e473573005b5e1c67e7e112e77a8`
Scope: read-only repository and authorized Codely installation inspection

## Executive finding

Codely currently has two separate persistence planes:

1. A protected, single-process server plane using three atomic JSON files under `CODELY_DATA_DIR`.
2. A browser-local plane using `localStorage` for the workspace, creative projects, favorites, preferences, drafts and AI memory.

They are not one authoritative cross-device database. Account project copies can be explicitly written to the server project file, but most workspace data remains browser-specific. Sessions, abuse controls and AI allowances are process-memory only. There is no SQLite, PostgreSQL, Supabase, IndexedDB, service worker cache or shared object-storage integration in the inspected source.

## Server-side stores

| Data | Authoritative source | Mechanism and structure | Configuration | Ownership / access | Durability and cross-device behavior | Classification | Future migration |
|---|---|---|---|---|---|---|---|
| Accounts and profiles | `server/auth.js` → `<CODELY_DATA_DIR>/accounts.json` | JSON v1 `{version, users[]}`. User records include UUID, normalized email, one-way scrypt hash, role, status, profile fields, access state, timestamps and session version. Avatar is an optional bounded data URL. Writes use a temporary file and rename. | `CODELY_DATA_DIR`; defaults to repository `.data` | Session-derived identity; separate admin routes; immutable email; CSRF/origin checks; file is never served | Survives one server restart on the same filesystem. Separate machines use separate files unless they deliberately share a directory, which is unsafe for concurrent Node processes | Real records when the selected data directory is real; synthetic in test directories | Preserve UUIDs and compatible scrypt strings; import transactionally into PostgreSQL `users`/`profiles`; do not migrate active sessions |
| Account project copies and revisions | `server/project-store.js` → `<CODELY_DATA_DIR>/projects.json` | JSON v1 `{version, projects[]}`. Each record has owner UUID, canonical project document, Project Brain, optimistic integer revision, bounded history and archive state. Fail-closed parsing and atomic replacement | Same `CODELY_DATA_DIR` | Every query includes the authenticated owner ID; writes require CSRF and matching base revision | Durable on one filesystem; mtime reload supports a helper process but there is no multi-process transaction or file lock | Real only when a user explicitly creates an account copy; otherwise file may not exist | PostgreSQL `projects` plus immutable `project_revisions`; compare-and-swap update inside a transaction |
| Client workspaces / professional records | `server/client-store.js` → `<CODELY_DATA_DIR>/client-workspaces.json` | JSON v1 with owner-scoped workspaces, Brand profiles, briefs, project references, hashed preview grants, feedback, approvals and audit events | Same `CODELY_DATA_DIR` | Owner checks on private routes; scoped hashed preview token on public review routes; revision checks | Single-filesystem persistence only; no production UI currently creates these records | Implemented backend contract; typically empty/uncreated in current installations | Normalize into client workspace, brand, brief, grant, feedback, approval and audit tables while preserving IDs and project revision references |
| Sessions | `server/auth.js` `Map` | SHA-256 of 256-bit cookie token maps to user, role, session version and created/last-seen timestamps | Process lifetime; cookie security environment settings | HttpOnly, SameSite=Strict cookie; secure mode under HTTPS; role-specific idle/max expiry | Lost on restart; impossible to share between application instances | Temporary runtime security state | Durable `sessions` table or approved shared session store with hashed token, expiry, revocation and device metadata |
| Sign-in throttles and account locks | `server/auth.js` in-memory maps | IP timestamp buckets and per-email failure/lock state | Process lifetime and rate-limit constants | Server-only | Lost on restart and not shared across instances | Temporary protection | Shared rate-limit store (PostgreSQL or Redis only if operationally justified); durable account lock fields where policy requires |
| Hosted AI usage | `server/ai-provider.js` in-memory server object and per-account `Map` | UTC-day request/result/token counters; synchronous reservation prevents one-process races | `CODELY_AI_*_DAILY_REQUESTS`, enforcement flag | Account ID comes from authenticated session | Resets at restart/midnight; not shared across instances; explicitly not billing-grade | Temporary development safeguard | Append-only AI usage ledger plus transactional daily/monthly allowance counters and idempotent reservation/finalization |
| Provider credentials | Process environment / optional uncommitted `.env` | Key/value configuration, not application data | `.env` and process environment | Server-only; dotfiles are blocked | Device-specific unless configured securely on each instance | Private configuration | Managed secret store/environment injection; never database rows or browser data |

## Browser-local stores

| Key / data | Source and structure | Ownership / durability | Cross-device limitation | Classification and migration |
|---|---|---|---|---|
| `codely-ws-v1` | `core/store.js`: workspace v1 with local owner, collections, component projects/version history, Brand Kits (including base64 logos), AI Studio history, local usage and settings | Origin/browser-profile scoped; no signed-in account namespace | Not visible on another browser profile or device. Different accounts using the same profile can see the same workspace | Real user-created local data. Export through Settings, validate, then import explicitly into account-owned database rows |
| Creator records | `platform/creator.js`: `settings.creativeProjects` and `settings.creativeRecoveries` nested inside `codely-ws-v1`; optional server sync metadata stores only server project ID/revision/owner ID | Local draft remains authoritative until explicit account-copy actions | Unsynced edits do not cross devices; stale revisions are detected for linked account copies | Real drafts. Migrate canonical projects only after account ownership confirmation; retain unresolved drafts as separate imports |
| `codely-fav` | Array of stable component IDs, shared by legacy and platform UI | Browser-local | No cross-device favorites | Real personalization; import idempotently into `(user_id, resource_key)` favorites |
| Collections | Nested in `codely-ws-v1`; ID, owner=`local`, name/description, component IDs and timestamps | Browser-local | No cross-device collections | Real personalization; preserve IDs where non-conflicting and create collection-item rows |
| Component projects | Nested in `codely-ws-v1`; project/items/source code and up to 30 item versions | Browser-local | Not the same schema as canonical account projects | Real local work; retain as legacy project type or migrate through the existing additive project normalizer |
| Brand Kits | Nested in `codely-ws-v1`; tokens, fonts, presentation settings and bounded base64 logo | Browser-local and potentially large | Logo unavailable on other devices | Real local data; move metadata to Brand profiles and decoded, validated logo bytes to private object storage |
| AI Studio history | Up to 40 records in `codely-ws-v1` with prompt, provider and result | Browser-local; may contain private prompts/code | No account isolation or cross-device history | Private user data; migrate only with explicit consent and retention policy |
| `codely-ai-memory` | `core/agent-memory.js`: enabled flag and up to 20 bounded notes; secret-like strings rejected | Browser-local | Not account scoped | Private user preference/context; migrate only after explicit user review and delete controls exist |
| `codely-pg-draft` | Playground draft name/layout/code | Browser-local recovery buffer | Device-specific | Recoverable draft, not canonical data; offer explicit import/attach to a project |
| `codely-recent`, `codely-brand`, `codely-platform` | Recent component IDs and legacy brand/platform preferences | Browser-local | Device-specific | Cache/preferences; migrate only useful settings, not transient recent history by default |
| `codely-theme`, `codely-motion`, `codely-sound`, `codely-xray`, `codely-intro-seen`, `codely-sb-collapsed` | UI preferences | Browser-local | Harmless inconsistency between devices | Keep as cache initially; optionally synchronize account settings later |
| `cl_xf` (`sessionStorage`) | Explorer search/filter/page state | Tab-session only | Intentionally temporary | Do not migrate |

## Files and assets

- Profile avatars are data URLs inside `accounts.json`, bounded to 64 KB by the current API.
- Brand Kit logos are data URLs inside browser localStorage, bounded by `core/store.js`.
- Canonical project `assets` currently describe references; there is no upload endpoint or shared binary store.
- Agent Pack assets are supplied explicitly at export time and are not a persistent asset service.
- Share links carry a read-only copy in the URL; they are not server records.

Future shared assets require a private bucket, server-issued scoped access, ownership/project metadata, MIME and size validation, content hashing, malware policy, deletion/retention rules and backup coverage.

## Test-only and generated data

- Automated tests use temporary OS directories and synthetic users. They must remain isolated from every founder/customer database.
- `C:\Users\kianj\.codex\test-data\codely-founder-baseline-02-50fc008` is a synthetic founder-testing account directory.
- `data/knowledge-index.json`, runtime chunks and registries are generated product artifacts, not user persistence.
- `node_modules`, browser caches, Knowledge caches and temporary atomic-write files are rebuildable/temporary and must not migrate.

## Critical limitations

1. JSON stores cannot provide safe cross-host transactions or reliable horizontal scaling.
2. A server restart logs everyone out and resets AI budgets and abuse state.
3. Browser-local records are shared by all Codely accounts in the same browser profile because the keys are not account-namespaced.
4. There is no authoritative shared asset store.
5. Current exports are the only portable backup for most browser-local data.
