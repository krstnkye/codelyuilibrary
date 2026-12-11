# Codely Agent 01 API contracts

Checkpoint: 2026-12-11

Implementation baseline: `57a988776a9027488a6d2b6a6ab907df1c02c542`

This document lists interfaces that exist in the source at the checkpoint above. It does not promise planned routes.

## Common HTTP boundary

- The whole application and every private API require a current member session. Owner identity comes from the session, never from a request body.
- `GET /api/auth/session` returns the current user and CSRF token. Private writes require same-origin JSON and `X-CSRF-Token`.
- Cross-account project and workspace reads return the same `404` as missing records.
- JSON bodies are bounded. Callers must handle `400`, `401`, `403`, `404`, `409`, `413`, `415`, `429` and `5xx` without inventing success.
- The account email is immutable. Profile name and avatar behavior remains owned by `server/auth.js`.

## Project ownership, persistence and revisions

All routes below are owner-scoped and implemented by `server/projects.js` and `server/project-store.js`.

| Method | Route | Request | Success |
|---|---|---|---|
| `GET` | `/api/projects` | Optional `?archived=1` | `{projects: [...]}` summaries |
| `POST` | `/api/projects` | `{project}` or a canonical project | `201 {project}` at revision 1 |
| `GET` | `/api/projects/:id` | None | `{project}` current envelope |
| `POST` | `/api/projects/:id/save` | `{baseRevision, project, label?}` | `{project}` at the next revision |
| `GET` | `/api/projects/:id/history` | None | `{revisions: [...]}` metadata |
| `POST` | `/api/projects/:id/restore` | `{baseRevision, revision}` | `{project}` restored as a new revision |
| `POST` | `/api/projects/:id/duplicate` | `{baseRevision, name?}` | `201 {project}` owned copy |
| `POST` | `/api/projects/:id/archive` | `{baseRevision}` | `{project}` archived |
| `POST` | `/api/projects/:id/unarchive` | `{baseRevision}` | `{project}` active |

Invalid canonical documents return `400 invalid_project`. A stale write returns `409 revision_conflict` with `currentRevision`. Persistence validates a copy, writes a private temporary file, atomically replaces the store, then publishes memory state; a failed write does not advance a revision or create a ghost project.

## Explicit account synchronization

`CodelyProjectSync.createClient({accountId, fetch?, now?})` exposes `create(project)`, `get(link)`, `save(link, project, label)`, `duplicateDraft(project, name)` and `list()`.

A confirmed link is `{serverId, revision, syncedAt}`. The transport checks `/api/auth/session` before and after a request, sends canonical project data only, never retries a write automatically and does not own local storage. It may reject with `account_required`, `offline`, `network_unconfirmed`, `invalid_response`, `account_changed`, `csrf` or `revision_conflict`; conflict errors expose `currentRevision`. If the server accepted and returned a valid write before the account changed or final confirmation failed, the rejection carries `remoteWriteConfirmed: true`; the local link still must not advance automatically.

Frontend requirement: keep `codely-ws-v1` drafts authoritative until the user explicitly enables sync. On conflict offer **Reload account copy** and **Duplicate my local draft**. Never force-save or advance a confirmed revision after an unconfirmed response.

## Project Brain

| Method | Route | Request | Success |
|---|---|---|---|
| `GET` | `/api/projects/:id/brain` | None | `{revision, brain, summary}` |
| `POST` | `/api/projects/:id/brain` | `{baseRevision, brain}` | `{project}` with the new revision |
| `DELETE` | `/api/projects/:id/brain` | `{baseRevision}` | `{project}` with cleared Brain data |

Brain input is bounded, secret-rejecting and versioned with its project. Invalid input returns `400 invalid_brain`; stale updates return `409 revision_conflict`. Ask Codely accepts `projectId`, then loads authorized context on the server. Browser-supplied `projectBrain` is deleted and is never authoritative.

## Hosted AI status and admission

- `GET /api/ai/status` returns provider configuration plus account-scoped usage and server aggregate usage.
- AI Studio `POST /api/ai` and Ask Codely `POST /api/ai/chat` share the same account and server hosted-request allowances.
- Defaults are 20 hosted requests per account per UTC day and 500 per server per UTC day. Configure `CODELY_AI_ACCOUNT_DAILY_REQUESTS`, `CODELY_AI_DAILY_REQUESTS` and `CODELY_AI_ENFORCE_LIMITS`.
- Deterministic registry responses do not reserve hosted usage. Reservation occurs before provider work and is synchronous within one Node process.
- Counters reset on process restart. They are development safeguards, not durable billing or subscription records.

Allowance exhaustion returns `429`. Provider configuration/failure is reported honestly; no local answer is labelled as hosted output.

## AI Studio structured generation

`POST /api/ai` accepts `{mode, input}`. `mode` must be one of the modes in `core/ai.js`; `input` is mode-specific. Success is:

```json
{"result": {"title": "..."}, "provider": "server", "contract": {"version": 1, "state": "ready"}}
```

The complete result shape is `RESULT_SCHEMA` in `core/ai.js`: `title`, `summary`, `framework`, `dependencies`, `files`, `code`, `properties`, `install`, `accessibility`, `warnings`, `variants` and `explanation`, with optional current `source` provenance. Unsupported operations, frameworks, resource IDs, paths, dependencies and property values are rejected. Bounded repair may correct provider formatting, but an invalid result is never returned as validated.

A supplied component ID is reloaded from the approved Knowledge Core. Browser-supplied source is not authoritative. Requested compatibility is checked before hosted use. Current result and each variant carry their own `resourceKey`, `componentId`, `variant`, `grounding`, `implementationHash` and `outputHash`; consumers must switch provenance when switching variants.

Generated files reject absolute paths, traversal, backslashes, URLs, hidden/empty segments, duplicates and `node_modules`. Customization values are checked against the declared property type, options and limits.

## Ask Codely streaming chat

`POST /api/ai/chat` accepts `{messages, context?, mode?, memory?, projectId?}` and returns Server-Sent Events. Existing events are `delta`, `tool`, `mode`, `sources`, `done` and `error`; additive version-1 `progress` events use `accepted`, `retrieving`, `tools`, `validating`, `complete`.

The final `done` event includes usage, executed tools, mode, provider and `contract`. Pre-stream validation failures are JSON HTTP errors. Post-stream failures are `error` events. Closing the response aborts provider/tool work where possible.

Ask Codely executes at most four tool rounds and six tool calls per request. Unknown tools, oversized batches, malformed arguments and tools outside the selected mode allowlist are rejected. Current tools are read-only. A mutating tool requires a separate ownership, validation, approval and audit contract.

## AI presentation contract

`core/ai-contract.js` is additive and versioned. Studio contracts expose state, progress, usage, validation findings, current provenance, preview readiness, allowed actions and `requiresExplicitApproval`. Chat completion exposes the same version and approval rule. Failures expose a stable error code, bounded message and recoverability. Existing consumers may ignore this field; new UI must not remove legacy event handling.

## Resource search and selection

The authoritative Knowledge Core is `server/knowledge/`. Ask Codely tools `searchComponents`, `getComponent`, `searchResources`, `getResource`, `relatedResources`, `searchPrompts` and `adaptPrompt` return only approved indexed records and stable identifiers. Smart Match/direct anchors do not bypass approval or requested compatibility.

There is no public browser search API for raw Knowledge records. Frontend discovery continues through the published client registry. AI selection happens through the server tools or grounded `/api/ai` flow. Run `npm run knowledge:sync` after publishing components and `npm run check` before integration.

Validated inventory at this checkpoint: 809 component recipes, 57 generated runtime chunks, 949 approved Knowledge resources and 42 prompts. These are different record types and must not be presented as one component count.

## Preview, compiler and Quality Engine

These are internal modules; no HTTP endpoint currently exists.

- `CodelyProjectCompiler.preview(project, pageId, registry, options)` returns `{html, css, js, page}` from the validated canonical project.
- `CodelyProjectCompiler.compile(project, registry, options)` returns `{project, files, manifest, findings, zip}` for standalone HTML/Blueprint only.
- `CodelyQuality.audit(project, registry, options)` returns `{ok, project, findings, counts}`. Each finding has `severity`, `code`, `certainty`, `scope`, `message` and `recommendation`.

Preview and export must use the same canonical project and approved registry. Execute preview only through `CodelySandbox.mount()` or `CX.stage()` with an opaque-origin iframe; never add `allow-same-origin`. Quality `error` findings block professional export. `warning`/`info` remain visible, and heuristic findings must not be relabelled as measured failures.

Complete-project WordPress, GoHighLevel, Systeme.io, React and other adapters are not implemented or verified. Component-level conversion does not establish project-level compatibility.

## Agent Pack generation

`AgentPack.build(project, approvedRegistry, options)` in `server/agent-pack.js` returns `{project, context, quality, files, manifest, zip}`. It requires a server-owned compatible approved Smart Block registry and currently supports standalone HTML only. Options may include `framework`, `includeProjectBrain`, authorized `brain`, task/request/revision and explicit `authorizedAssets` entries `{id,path,content}`.

The package includes real compiler output, required implementation documents, canonical configuration, design tokens and component/asset manifests. `agent-pack.json` records SHA-256 hashes, sizes, capabilities and limitations. Brain data is excluded unless explicitly authorized. Unsafe paths, secrets, unapproved assets, incompatible projects, unsupported frameworks and Quality errors are rejected.

There is deliberately no Agent Pack HTTP route yet: current Creator kit blocks use `resourceId: null`, so the server cannot safely resolve them through the approved production Smart Block registry. Agent 02 must not add a route that accepts an untrusted client registry.

## Client workspaces and Brand Vault

Brand profiles are implemented inside the version-1 owner-only client workspace contract; they are not a global public profile API. Owner routes are `GET/POST /api/client-workspaces`, `GET /api/client-workspaces/:id`, plus revision-protected child routes for `brand-profiles`, `briefs`, `projects`, `previews`, feedback resolution and `handoff`. Exact inputs and public capability-preview behavior are documented in `docs/CLIENT_WORKSPACE_CONTRACTS.md`.

Every workspace write requires `baseRevision`; stale writes return `409 revision_conflict`. Applying a brand saves a new canonical project revision before linking it. Public preview tokens are hashed at rest, revocable, optionally expiring and scoped to one exact project revision. There is no team-role, payment, client-account, binary upload or agency UI contract in this checkpoint.

## Known integration limits

- AI usage counters are process-memory development controls.
- Live provider behavior needs an owner-configured server key and has not been exercised in this sanitized checkpoint.
- Account sync, AI-3 status/progress, Quality results, compiler export, Agent Pack and client workspace product interfaces remain Agent 02 work.
- Hosted forms/leads and complete-project external-platform adapters are not available.
- Agent 03's additional two-account acceptance test exists on its QA branch and is not claimed as merged into this baseline.
