# Account sync frontend design

## Intent

Prepare the validated Creator for consolidated integration by adding the smallest useful frontend consumer of Agent 01's existing `CodelyProjectSync` contract. A creator may explicitly create an account copy, save a linked account copy, reload a newer account copy after a revision conflict, or duplicate the complete local draft. Local recovery remains authoritative until the user chooses an account action.

## Goals

- Keep every existing `codely-ws-v1` project and recovery snapshot intact.
- Store only `{serverId, revision, syncedAt}` beside a local Creator record.
- Make local, linked, saving, saved, conflict and recoverable-error states explicit.
- Never retry unconfirmed writes or force-save a stale revision.
- Prove both conflict choices preserve a complete project.

## Non-goals

- No automatic/background sync, data migration, new persistence API, or backend change.
- No Agent Pack button for `resourceId: null` projects.
- No claim of cross-device collaboration beyond the validated account project API.

## Approach

Use `core/project-sync.js` unchanged and load it before `platform/creator.js`. Add a compact account-copy control to the Creator header. The frontend obtains the authenticated account ID from `/api/auth/session`, creates a versioned sync client, and persists confirmed links only after a successful response. A conflict dialog offers exactly **Reload account copy** and **Duplicate my local draft**; cancelling changes nothing.

## Constraints

- Existing routes, localStorage keys, sandbox boundaries and canonical project normalization remain unchanged.
- User/account text is escaped before HTML insertion.
- Status and errors are accessible without relying on color.
- Agent 03 owns final reconciliation; this branch is not merged into `main`.

## Evidence

Focused browser assertions cover opt-in creation, linked save, two-session conflict, reload, duplication, network failure, local preservation and post-refresh reopening. Full lint, unit, repository and browser suites remain release gates.
