# Codely client workspace contracts

Status: validated foundation on `codex/codely-client-foundations` at `12b1692`  
Owner: Development Agent 01

## Boundary

This first Milestone 5 slice adds owner-only client workspaces over the existing canonical project store. It does not add a second project model, change `codely-ws-v1`, or expose an agency UI.

- Schema and pure validation: `core/client-workspace.js`, `schemas/client-workspace.schema.json`
- Tenant persistence and audit records: `server/client-store.js`
- HTTP boundary and read-only preview renderer: `server/client-workspaces.js`
- Exact historical project lookup: `server/project-store.js` `getRevision()`
- Handoff manifest and ZIP: `server/professional-handoff.js`

Owner identity always comes from the authenticated session. Callers never send or select an owner ID.

## Authenticated owner API

Every write uses same-origin JSON plus the existing session CSRF token. `baseRevision` is the current client-workspace revision; stale writes return `409 revision_conflict` and `currentRevision`.

| Method and route | Purpose | Required input |
|---|---|---|
| `GET /api/client-workspaces` | List the signed-in owner's active workspaces | None |
| `POST /api/client-workspaces` | Create a workspace | `workspace` matching schema v1 |
| `GET /api/client-workspaces/:id` | Read brands, briefs, linked revisions, previews, feedback, approvals and audit | None |
| `POST /api/client-workspaces/:id/brand-profiles` | Add one reusable Brand Vault profile | `baseRevision`, `brandProfile` |
| `POST /api/client-workspaces/:id/briefs` | Add one reusable structured brief | `baseRevision`, `brief` |
| `POST /api/client-workspaces/:id/projects` | Link an owned project revision and optionally apply a brand | `baseRevision`, `projectId`, `projectRevision`, optional `brandProfileId`, `briefId` |
| `POST /api/client-workspaces/:id/previews` | Issue a revision-pinned preview grant | `baseRevision`, project/revision/page, reviewer name, permissions, optional expiry |
| `POST /api/client-workspaces/:id/previews/:grantId/revoke` | Revoke a grant immediately | `baseRevision` |
| `POST /api/client-workspaces/:id/feedback/:feedbackId/resolve` | Resolve or reopen revision-bound feedback | `baseRevision`, `resolved` |
| `POST /api/client-workspaces/:id/handoff` | Download the exact linked revision as a professional ZIP | `projectId`, `projectRevision` |

Applying a brand profile saves a new canonical project revision before linking it. Client workspaces link exact project revisions, not mutable latest-project aliases.

## Capability preview API

Creating a preview returns the 64-character token once. Only its SHA-256 hash is stored.

- `GET /client-preview/:token` serves a read-only page with no project JSON or privileged application controls.
- `POST /api/client-preview/:token/feedback` accepts a bounded comment and optional block target only when the grant permits feedback.
- `POST /api/client-preview/:token/approval` accepts an immutable `approved` or `changes_requested` event only when the grant permits approval.

Preview grants can expire within 90 days and can be revoked. Responses use `no-store`, `no-referrer`, `nosniff`, `noindex` and a restrictive CSP. Public writes are limited to 30 per token per five-minute process window. The token is the reviewer capability; treat it like a private link.

## Handoff contract

The ZIP contains every actually available Creator export plus:

- `HANDOFF.json` with paths, byte sizes and SHA-256 hashes
- `CLIENT.md`, `BRAND.md`, `CREATIVE_BRIEF.md`, `APPROVALS.md`
- `QUALITY.json`, `SETUP.md`, `LIMITATIONS.md`

`sourceIncluded` is true only when real deployable source files exist. Current Creator kits export canonical configuration and design specifications, so their handoff truthfully reports `sourceIncluded: false`.

## Validated security behavior

- Another account receives `404` for an owner's workspace or project.
- Raw preview tokens never appear in the persistence file.
- Feedback and approval remain bound to the grant's project, revision and page.
- Revoked and expired links return `410`.
- Secret-like workspace content, unsafe keys, invalid IDs, oversized collections and unsupported asset metadata are rejected.
- `.data/client-workspaces.json` and all server source remain outside the public file boundary.

## Current limits

- Storage is atomic JSON for one Node process, not a transactional multi-instance collaboration database.
- Approved assets are metadata references only; binary upload/object storage is not implemented.
- There is no team-role, white-label, payment or client-account system in this slice.
- Client identity is the reviewer label attached to possession of a private token; stronger verified-client identity needs a separate authenticated-client contract.
- Agent 02 still needs to build the private owner UI and client feedback/approval UI against these routes.

## Agent 02 acceptance sequence

1. Keep local Creator projects local until the user explicitly enables account sync.
2. Create or select an account project, then create a client workspace.
3. Add brand and brief records; link the exact owned project revision.
4. Show the returned preview URL once and offer copy/revoke controls.
5. Render feedback and immutable approvals from the owner-only workspace response.
6. Disclose `sourceIncluded` and limitations before handoff download.
7. Handle `404`, `409`, `410`, `413`, `415` and `429` without force-saving or inventing success.
