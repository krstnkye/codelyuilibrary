# Frontend persistence handoff

This file freezes the Milestone 3.6B integration behavior for Agent 02. It does not announce live database functionality.

## UI states

Every account-backed mutation moves through `unsaved` → `saving` → `synced`, or terminates as `offline`, `conflict`, `failed` or `session-expired`. Only a response containing the confirmed server revision may display “Saved to account.” A browser write remains “Saved on this device.”

## Draft rules

- Preserve the complete local draft on network, 401, 409, 413, 429 and 5xx failures.
- A 409 offers reload account copy, duplicate local draft and cancel; never overwrite automatically.
- A late response is ignored when account, request generation, local revision or route context changed.
- Cache keys include immutable account UUID. Sign-out removes private response caches.

## Assets

Upload UI waits for server initiation and finalization. It displays local-only until the server returns an owned asset ID. Never store credentials or unrestricted private object URLs. Missing/unauthorized assets remain visible as actionable findings, not broken silent previews.

## Service states

`persistence_unavailable` means shared saves are disabled and recoverable local drafts remain local. `session_expired` requests re-authentication. Dashboard totals come only from a confirmed server response; unavailable totals render an honest empty/unavailable state, not cached values from another account.

## Integration acceptance

Agent 02 connects this contract only after Agent 01 exposes tested endpoints. Agent 03 independently verifies account switching, stale async rejection, conflict recovery, offline preservation, accessibility and no misleading sync labels.
