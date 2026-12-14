# Codely integration contracts

This is the contract index, not a second architecture document. Detailed rules stay beside their implementation.

Updated: 2026-12-11

| Contract | Version / authority | Consumer guidance |
|---|---|---|
| Published component record | `schemas/component.schema.json`; `core/registry.js`; component ID is stable | Use the registry ID across UI, AI, Remix, Playground and exports; never invent a component ID |
| Product record | `schemas/product.schema.json`; `data/product-registry.json` | Status must describe working behavior; unfinished products remain in-progress or disabled |
| Prompt record and filling | `content/prompts.js`; `core/prompts.js` | Official prompts are reviewed records; adapted prompts remain user-owned drafts |
| Portable prompt composition | `core/prompts.js` `compose()`; `platform/prompts.js` | Context is allowlisted and bounded; concise/comprehensive Markdown is a manual export, not a native agent connection or complete Agent Pack |
| Preview execution | `core/sandbox.js`; `CX.stage()` / `CodelySandbox.mount()` | Never execute user or AI code in the parent page; never add `allow-same-origin` |
| Component export | `core/convert.js` | Only advertise formats with real output; Tailwind requires a hand-written version |
| AI provider | `server/ai/index.js` and `server/ai/providers/` | Adapter implements `turn`, `streamText`, `generateJSON`; credentials stay in `.env` |
| AI agent tools | `server/ai/tools.js`; `docs/CODELY_AI_ARCHITECTURE.md` | Tools remain read-only and schema-validated; changes happen through user-clicked application actions |
| Knowledge resource identity | `server/knowledge/core.js`; `server/ai/tools.js`; `tests/qa-knowledge-identifiers.test.js` | The canonical public identifier is the composite `resource.key` (`type:id`). Bare `id` remains metadata/backward-compatible display data and must not be used for untyped retrieval because values such as `ai` and `playground` are intentionally shared across resource types |
| Hosted AI admission and usage | `server/ai-provider.js`; `.env.example` | AI Studio and Ask Codely share one per-account allowance and one server allowance; deterministic registry answers do not consume hosted usage; counters are process-memory development controls |
| AI Studio source grounding | `server/ai-provider.js`; `core/ai.js` | Selected IDs are reloaded from the approved registry; canonical source replaces browser-supplied source; every variant carries current provenance and unsafe output paths/property values are rejected |
| AI-3 interface contract | `core/ai-contract.js`; additive `contract` fields on `/api/ai` and chat completion/error events | Studio exposes readiness, usage, findings, provenance, preview isolation, actions and approval requirements. Chat streams versioned progress stages and retains existing delta/tool/source events |
| Authentication/session | `server/auth.js` | Member APIs derive identity from the session; writes use same-origin plus CSRF; email is immutable |
| Canonical project | Version 1: `core/project.js`, `schemas/project.schema.json` on `codex/codely-platform-core` | Full schema, endpoints, errors and Agent 02 sequence: `docs/PLATFORM_CORE_CHECKPOINT.md` |
| Local creative project consumer | `content/creative-kits.js`, `core/creator.js`, `platform/creator.js` on `feature/codely-creative-experience` | Stores normalized schema-v1 documents under existing `codely-ws-v1` settings; sections use `resourceId: null` and are not claimed as approved Smart Blocks |
| Universal platform engines | Milestone 2: project/Smart Block/state/compatibility/compiler contracts at `1c96a36` | Exact APIs, module order, examples and supported limitations: `docs/PLATFORM_ENGINE_CONTRACTS.md` |
| Project Quality Engine | `core/quality.js`; deterministic report contract | Run before offering a professional export; block on `error`, show `warning` and `info`, and distinguish `certainty: measured` from `heuristic` |
| Client workspace and Brand Vault | Version 1: `core/client-workspace.js`, `schemas/client-workspace.schema.json`, `server/client-workspaces.js` at `12b1692` | Owner-only workspace, reusable brands/briefs, exact project revisions, revocable previews, feedback, approvals and truthful handoff; consumer sequence: `docs/CLIENT_WORKSPACE_CONTRACTS.md` |
| Generated runtime catalog | `tools/component-factory.js`, `data/runtime-index.js`, `data/chunks/`, `runtime-loader.js` | Generated IDs and category chunks must match the published recipe source; run `npm run components:export` after recipe changes and `npm run runtime:check` before integration |
| Explicit account project sync transport | `core/project-sync.js`, version 1 | Caller supplies the signed-in account ID and acts only after an explicit user choice. The module validates canonical documents, confirms the same account before and after requests, never retries writes, exposes revision conflicts, and does not own local storage or drafts |
| Frontend persistence presentation | `core/persistence-ui.js`, version 1; consumes `CODELY_FRONTEND_PERSISTENCE_CONTRACT.md` | Pure state translation only: never performs storage or network I/O. Show account-synced only after a matching request/account/local-revision token receives a valid server revision; keep local drafts for every failure. Account caches must be keyed and cleared by immutable account ID |
| Project Context Composer | `core/project-context.js`, version 1 | Compose only authorized canonical project/Project Brain data; scope to project/page/block, keep Design Lock and checkpoints, reject secrets and keep the Markdown package bounded |
| Complete Agent Pack | `server/agent-pack.js`, version 1 | Reuses the canonical compiler, Quality Engine and ZIP writer. Requires an approved Smart Block registry; supports standalone HTML only; authorized assets are explicit; no Brain data is included by default; inspect `agent-pack.json` hashes before delivery |
| Agent 01 frontend/API handoff | `CODELY_AGENT01_API_CONTRACTS.md` at the current combined checkpoint | Exact implemented routes, module contracts, error behavior, authorization rules and known limits for Agent 02; nonexistent APIs are explicitly identified |

## Contract-change rules

1. Preserve existing IDs, routes, storage keys and globals unless a migration is approved.
2. Add a schema version when stored meaning changes; never reinterpret old data silently.
3. Server-controlled identity, ownership, revision and authorization fields are never accepted from clients.
4. New writes define validation, permissions, size limits, conflict behavior and tests.
5. Consumers handle documented errors; they do not bypass them with parallel storage or endpoints.
6. Update this index, the feature matrix and progress ledger in the same validated batch.

## Open contract requests

- Agent 02 may now consume the private owner and capability-preview APIs documented in `docs/CLIENT_WORKSPACE_CONTRACTS.md`; do not create a parallel client/brand/brief store. The first UI must remain owner-only until its two-account and revoked-link browser checks pass.
- Agent 02 now loads `core/project-sync.js` only for the explicit Creator account-copy workflow; `core/store.js` is unchanged and existing `codely-ws-v1` drafts are not migrated.
- Local-to-account sync implementation: `platform/creator.js` explicitly creates or saves the normalized account copy and stores only `{serverId, revision, syncedAt}` beside the local record. Local recovery remains active. A `409 revision_conflict` offers **Reload account copy** (with an additive local backup) or **Duplicate my local draft** (a separate private project); it never force-saves or silently replaces content. `tests/e2e.js` proves both choices with two signed-in browser contexts on Agent 02 commit `7df56f5`.
- Form integration request: creator forms currently remain disabled with `submissionMode: integration-required`. Agent 01 should publish a provider-neutral form endpoint/record with authenticated project ownership, field allowlist, rate limit, spam handling, consent metadata, success/error envelopes, and an integration test before Agent 02 enables submission.
- Agent 02 should review the four reference Smart Blocks and request any missing property type before creating production visual definitions; do not fork the schema.
- Agent 02 must claim `index.html` before loading the engine modules and keep previews routed through `CodelySandbox`.
- Agent 02 should connect the canonical compiler to the creator export dialog only after verifying manifest disclosure and the deterministic fixture in the existing sandbox workflow.
- Hosted form submission still needs a separate authorized server contract, privacy/retention decision and rate-limit tests before any UI enables it.
- Agent 02 should expose `CodelyQuality.audit(project, registry, options)` beside export when integrating canonical projects; do not relabel heuristic overflow findings as measured browser failures.
- Agent 02 must claim `index.html` before switching from eager recipe scripts to `data/runtime-index.js` plus `runtime-loader.js`; preserve stable IDs and verify every route and lazy source-loading action in the browser suite.
- Agent Pack UI request: the versioned generator is now available in `server/agent-pack.js`. Agent 02 should expose it only for compiler-ready canonical projects, disclose standalone/frontend-only status before download, and inspect `agent-pack.json`; local Creator kits with `resourceId: null` remain ineligible until they use approved Smart Blocks.

## Active integration dependencies

| Dependency | Provider / consumer | Affected files | Required behavior and acceptance |
|---|---|---|---|
| AI-3 product UI | Agent 01 / Agent 02 | `core/ai-contract.js`, `server/ai/agent.js`, `serve.js` / `platform/studio.js`, `app.js` | Consume additive `contract` and progress events without breaking existing delta/tool/source events. Cancellation and recoverable failures remain visible. Browser acceptance covers success, cancellation, provider failure and allowance exhaustion. |
| Explicit account project sync | Agent 01 / Agent 02 | `core/project-sync.js`, `/api/projects` / `platform/creator.js` | User explicitly opts in; failed or stale writes never advance the confirmed revision or replace a local draft. Two-session browser acceptance proves both conflict recovery choices. |
| Project Core status presentation | Agent 01 / Agent 02 | `CODELY_PROJECT_CORE_CONTRACT.md`, `CODELY_FRONTEND_PERSISTENCE_CONTRACT.md` / `core/persistence-ui.js`, `platform/creator.js` | A matching confirmed revision is the only account-saved state. Local edits invalidate active confirmations. Offline, 401, 409, 429, account-change and 5xx states preserve the draft and remain distinguishable. Asset/statistics UI remains disabled until real routes exist. |
| Agent Pack review/download | Agent 01 / Agent 02, then Agent 03 | `server/agent-pack.js`, `core/project-compiler.js` / Creator export UI | Block until selected blocks resolve through an approved production Smart Block registry. Disclose standalone/frontend-only limits, inspect `agent-pack.json`, and independently extract and serve the archive. Do not add an endpoint that accepts an untrusted client registry. |
| Combined source reconciliation | Agent 03 / Agents 01 and 02 | Agent 03 `b3d2780` manifest, reconciliation matrix and QA test | Agent 03 found no missing or conflicting backend production entry. Integrate its documentation/test delta without replacing the combined tree, then rerun lint, all tests, repository checks and browser acceptance. |

Account-sync extension: a valid create/save response followed by failed final account confirmation rejects normally and adds `remoteWriteConfirmed: true`. The caller preserves its local draft and existing confirmed link, discloses the accepted remote write, and requires reauthentication; it never exposes the discarded project payload across accounts.

Final consolidation authority: Agent 03 must follow `CODELY_HANDOFF_TO_AGENT03.md`, preserve the newer bounded/cancellation/persistence/export behavior, and pass `CODELY_AGENT01_VALIDATION_REPORT.md` gates before representing the master backend as validated.

## Milestone 3.6B persistence boundary

- `server/persistence/contracts.js` defines the shared repository vocabulary and stable error codes.
- `server/persistence/accounts.js`, `sessions.js` and `auth-throttle.js` preserve the existing JSON authentication fields while storing only compatible password hashes, SHA-256 session/CSRF hashes and opaque throttle scopes. `server/auth.js` consumes these adapters through `createAuth({ repositories })`; the founder application does not activate them until the application bootstrap and live PostgreSQL acceptance pass.
- `server/persistence/personalization.js` stores account settings, preferences and bounded recently-used resource keys in one optimistic-revision document; favorites replacement and collection writes are transactional and owner-scoped. Public HTTP routes are not yet active.
- `server/persistence/brands-assets.js` persists normalized Brand Profiles and private asset metadata. Storage adapters must generate `accounts/<account UUID>/...` keys, verify the uploaded file before metadata creation, and delete the object only through an authenticated owner flow. Metadata persistence does not imply that binary storage or download routes exist.
- `server/persistence/usage-idempotency.js` reserves AI units under shared database advisory locks and stores only provider metadata supplied after dispatch. Idempotency keys are account/operation scoped and request-digest bound; a different payload with the same key returns `idempotency_conflict`. Routes and the AI gateway are not wired yet.
- Schema version 2 is the required database version for this branch. Startup must reject older/newer schemas rather than applying migrations automatically or falling back to JSON.
- `CODELY_PROJECT_CORE_CONTRACT.md` freezes project summaries, sync states and conflict behavior for Agent 02.
- PostgreSQL mode requires explicit configuration and never falls back to JSON when unavailable.
- `server/persistence/composition.js` is the only supported construction boundary for new shared persistence. It verifies schema history before returning repositories and closes the pool on initialization failure. Until every required repository and async HTTP adapter exists, `serve.js` rejects PostgreSQL mode rather than mixing PostgreSQL and JSON.
- `serve.js#createPostgresTestApplication()` is the only current PostgreSQL HTTP activation path. It requires all three synthetic-test opt-ins, uses the centralized composition result for auth and projects, and disables unwired persistence routes with `persistence_route_unavailable`. It is an acceptance seam, not founder or production activation.
- `server/personalization-routes.js` derives account ownership only from the authenticated member. `PUT /api/account/settings` accepts `{baseRevision, document}`; favorites accepts `{favorites}`; collections accepts `{collection}`. Settings and collections propagate `revision_conflict`; favorites replacement is atomic but its independent revision contract remains an open schema requirement.
- `server/brand-routes.js` exposes owner-scoped Brand Profiles at `GET/PUT /api/account/brands` and `GET /api/account/brands/:uuid`. Creates accept `{brandProfile:{profile}}`; updates also include repository UUID and `baseRevision`. It does not imply that browser-local Brand Kits or private assets are synchronized.
- `server/asset-routes.js` accepts authenticated raw-byte `POST /api/account/assets` with declared content type plus `X-Codely-File-Name`, `X-Codely-Asset-Kind`, optional project UUID and required font-license acknowledgment. `GET /api/account/assets/:uuid/content` revalidates bytes and never exposes a storage key; `DELETE` moves bytes to recoverable trash before tombstoning metadata and restores them if the metadata write fails. The local adapter requires an explicit external root; production object storage is still a separate provider implementation.
- The project repository contract includes create/list/get/save plus historical reads, restore, duplicate, Project Brain operations and archive transitions. `server/projects.js` is async-compatible with both the existing synchronous JSON store and PostgreSQL repository; client-workspace and authentication composition still block PostgreSQL application activation.
- `server/auth.js` and `serve.js` treat account/session lookup as asynchronous. JSON behavior, cookies, CSRF, access enforcement and admin routes remain unchanged. Repository-backed authentication is injected through the same route implementation; durable activation still requires the asynchronous persistence bootstrap plus live HTTP and two-instance acceptance.
- The existing routes and JSON stores remain authoritative in the founder application until live PostgreSQL, two-instance, isolation, migration and recovery acceptance pass.
- Agent 02 must not label browser saves as account-synced and must preserve drafts for every documented error state.
- Agent 03 owns independent PostgreSQL/account-isolation, stale-write, restart, backup/restore and cross-instance acceptance once an isolated runtime is approved.

### Durable hosted-AI usage

- `createProvider({ usageRepository })` consumes the centralized usage repository. Hosted Studio and chat operations share the durable account/server ledger; deterministic registry answers remain free.
- Clients may send `X-Codely-Request-Id` as a UUID. The server generates one when absent, rejects malformed values, and rejects a duplicate accepted UUID before provider work. Durable response replay is not yet available.
- `provider.statusAsync(accountId)` is the durable usage-status boundary. Synchronous `status(accountId)` remains compatible with founder JSON startup and process-local development counters.
- PostgreSQL HTTP AI activation requires the synthetic test guards plus `CODELY_ENABLE_POSTGRES_AI_ACCEPTANCE=1`. Without it, the routes fail closed with `persistence_route_unavailable`; they never substitute process-local accounting.
- `CODELY_AI_RESERVATION_TIMEOUT_MS` defaults to 15 minutes and is bounded to 1 minute–24 hours. A new reservation releases older `reserved` rows for the same account before evaluating quota. Cross-account/operator cleanup is not implied.
- `idempotency.claim()` returns `{state:'claimed', recovered:true}` when it atomically replaces an expired claim. Active matching completed claims still replay; active mismatched hashes still return `idempotency_conflict`.
- Operator-wide abandoned-reservation cleanup and idempotent result storage remain release blockers.
