# Codely integration contracts

This is the contract index, not a second architecture document. Detailed rules stay beside their implementation.

Updated: 2026-12-10

| Contract | Version / authority | Consumer guidance |
|---|---|---|
| Published component record | `schemas/component.schema.json`; `core/registry.js`; component ID is stable | Use the registry ID across UI, AI, Remix, Playground and exports; never invent a component ID |
| Product record | `schemas/product.schema.json`; `data/product-registry.json` | Status must describe working behavior; unfinished products remain in-progress or disabled |
| Prompt record and filling | `content/prompts.js`; `core/prompts.js` | Official prompts are reviewed records; adapted prompts remain user-owned drafts |
| Preview execution | `core/sandbox.js`; `CX.stage()` / `CodelySandbox.mount()` | Never execute user or AI code in the parent page; never add `allow-same-origin` |
| Component export | `core/convert.js` | Only advertise formats with real output; Tailwind requires a hand-written version |
| AI provider | `server/ai/index.js` and `server/ai/providers/` | Adapter implements `turn`, `streamText`, `generateJSON`; credentials stay in `.env` |
| AI agent tools | `server/ai/tools.js`; `docs/CODELY_AI_ARCHITECTURE.md` | Tools remain read-only and schema-validated; changes happen through user-clicked application actions |
| Authentication/session | `server/auth.js` | Member APIs derive identity from the session; writes use same-origin plus CSRF; email is immutable |
| Canonical project | Version 1: `core/project.js`, `schemas/project.schema.json` on `codex/codely-platform-core` | Full schema, endpoints, errors and Agent 02 sequence: `docs/PLATFORM_CORE_CHECKPOINT.md` |
| Local creative project consumer | `content/creative-kits.js`, `core/creator.js`, `platform/creator.js` on `feature/codely-creative-experience` | Stores normalized schema-v1 documents under existing `codely-ws-v1` settings; sections use `resourceId: null` and are not claimed as approved Smart Blocks |

## Contract-change rules

1. Preserve existing IDs, routes, storage keys and globals unless a migration is approved.
2. Add a schema version when stored meaning changes; never reinterpret old data silently.
3. Server-controlled identity, ownership, revision and authorization fields are never accepted from clients.
4. New writes define validation, permissions, size limits, conflict behavior and tests.
5. Consumers handle documented errors; they do not bypass them with parallel storage or endpoints.
6. Update this index, the feature matrix and progress ledger in the same validated batch.

## Open contract requests

- Agent 02 must record the exact local-to-account project sync UX before Agent 01 changes `core/store.js` or adds migration behavior.
- Agent 01 must publish unified resource and Smart Block schemas before Agent 02 persists new block types into canonical projects.
- Canonical project export needs an explicit output manifest and deterministic fixture before either agent exposes it in the UI.
- Local-to-account sync request: the caller is `platform/creator.js`; an explicit “Enable account sync” action should `POST /api/projects` with the normalized local document, then store only `{serverId, revision, syncedAt}` beside the local record. Local autosave remains authoritative until enabled. A `409 revision_conflict` must offer **Reload account copy** or **Duplicate my local draft**; it must never force-save or silently replace local content. Acceptance: two browser sessions create a conflict and both choices preserve one complete project.
- Form integration request: creator forms currently remain disabled with `submissionMode: integration-required`. Agent 01 should publish a provider-neutral form endpoint/record with authenticated project ownership, field allowlist, rate limit, spam handling, consent metadata, success/error envelopes, and an integration test before Agent 02 enables submission.
- Project source export request: provide a versioned manifest describing output paths, framework target, dependencies, unsupported features and deterministic fixture hash. Until then Agent 02 exports only project configuration, tokens, `DESIGN.md`, and funnel specification.
