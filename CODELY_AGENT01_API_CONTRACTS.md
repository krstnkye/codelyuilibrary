# Codely Agent 01 API contracts

Checkpoint: 2026-12-11

## Hosted AI admission

- AI Studio `POST /api/ai` and Ask Codely `POST /api/ai/chat` share the same account and server hosted-request allowances.
- Defaults: 20 hosted requests/account/UTC day and 500/server/UTC day. Configure with `CODELY_AI_ACCOUNT_DAILY_REQUESTS`, `CODELY_AI_DAILY_REQUESTS`, and `CODELY_AI_ENFORCE_LIMITS`.
- Deterministic registry responses do not reserve hosted usage. Reservations occur before provider work and are synchronous inside one Node process.
- `GET /api/ai/status` reports account-scoped usage plus server aggregate. Counters reset on restart and are not billing records.

## AI tool execution

- Ask Codely executes at most four tool rounds and six tool calls per request.
- Unknown tools, oversized batches and tools outside the selected mode's allowlist are rejected before execution.
- All current tools are read-only. A future mutating tool requires a separate ownership, validation, approval and audit contract.

## AI Studio grounded results

- A supplied component ID is reloaded from the approved Knowledge Core. Browser-supplied source is not authoritative.
- Requested framework, resource approval and compatibility are checked before hosted usage is admitted.
- Every grounded result and variant carries `resourceKey`, `componentId`, `variant`, `grounding`, `implementationHash` and `outputHash` provenance.
- Output files reject absolute paths, traversal, backslashes, URLs, duplicate paths and unsafe segments. Customization properties are type/value checked.

## Account project sync

`CodelyProjectSync.createClient({ accountId, fetch?, now? })` exposes:

- `create(project)`
- `get(link)`
- `save(link, project, label)`
- `duplicateDraft(project, name)`
- `list()`

A link is `{ serverId, revision, syncedAt }`. The transport confirms the same signed-in account before and after a response, sends canonical project data only, never retries a write automatically and exposes `currentRevision` on a conflict. It owns no storage or UI; local drafts remain with the caller.

## Project persistence

Server writes validate a copy first, write a private temporary file, atomically replace the store and only then publish new in-memory state. Validation or disk failure cannot advance a revision, archive a project or create a ghost record. Unsupported persisted formats fail closed.

## Resource integrity

`npm run check` verifies 809 recipe IDs in 57 runtime chunks and a 949-record approved Knowledge Core containing 42 prompts. Source/generated ID, count, category, metadata and content-hash drift fails validation.
