# Codely Project Core contract v1

**Status:** backend/frontend integration contract; PostgreSQL transport is not active in the founder application.

This contract accepts the Agent 02 proposal in `CODELY_PROJECT_CORE_CONTRACT_PROPOSAL.md` and preserves both existing document types: component workspaces and canonical Creator website/funnel/application projects. Project Core unifies identity, ownership, revision and sync semantics; it does not flatten specialized editors into an incompatible document.

## Project summary

```json
{
  "contractVersion": 1,
  "id": "uuid",
  "localId": "device-record-id",
  "type": "website",
  "title": "Project name",
  "updatedAt": "UTC ISO timestamp",
  "revision": { "number": 4 },
  "persistence": {
    "scope": "account",
    "state": "synced",
    "lastLocalSaveAt": null,
    "lastAccountSaveAt": "UTC ISO timestamp"
  },
  "capabilities": { "edit": true, "accountSave": true, "qualityCheck": true, "exports": ["blueprint"] },
  "assets": [],
  "conflict": null
}
```

Owner IDs are never accepted as authorization input from the browser and need not be returned in list payloads.

## Required API behavior

- `GET /api/projects`: owner-scoped, cursor-bounded summaries.
- `POST /api/projects`: CSRF plus idempotency key; returns server UUID and revision 1 only after commit.
- `GET /api/projects/:id`: owner-scoped canonical document, brain, revision and capabilities.
- `PUT /api/projects/:id`: requires `baseRevision` and idempotency key. Returns the confirmed next revision.
- `GET /api/projects/:id/history`: owner-scoped immutable revision metadata.
- `POST /api/projects/:id/duplicate`: creates a distinct UUID and does not copy private client context by default.
- `GET/PUT /api/account/settings`, `/api/account/favorites`, `/api/account/collections`, `/api/account/brands`: independently revisioned account records.
- Asset APIs use initiate/finalize/delete operations; the server validates bytes and never returns storage credentials.

The existing JSON endpoints remain unchanged until the PostgreSQL implementation passes acceptance. Route version changes, if needed, must be backward-compatible or explicitly versioned.

## Stable error/state mapping

| HTTP/code | Frontend state | Required action |
|---|---|---|
| 200/201 | `synced` | Record returned revision and server time |
| network / `persistence_unavailable` | `offline` or `failed` | Preserve draft; retry explicitly |
| 401 `session_expired` | re-auth required | Preserve draft; do not retry mutation automatically |
| 403 | forbidden | Do not reveal object metadata |
| 409 `revision_conflict` | `conflict` | Offer reload account copy or duplicate local draft |
| 413 | failed | Preserve draft and identify size limit |
| 429 | delayed | Respect `Retry-After`; no automatic loop |

Every response includes a request ID, UTC server time and contract version once this transport is implemented.

## Cache and account switching

Account-scoped caches are keyed by immutable account UUID. Signing out clears private cached responses and invalidates outstanding requests. Recoverable drafts may remain encrypted/account-scoped only when the user explicitly keeps them. A response initiated for one account or older local revision cannot update another account or a newer draft.

## Acceptance ownership

- Agent 01: repositories, schemas, auth, authorization, migrations, conflict and export contracts.
- Agent 02: sync states, offline draft UI, conflict recovery, account-scoped cache and honest capability copy.
- Agent 03: two-account isolation, two-instance persistence, late response rejection, conflicts and archive parity.
