# Codely Project Core frontend contract proposal

**Status:** proposal for Agent 01 review; no database or persistence implementation is introduced here.
**Frontend evidence:** `core/store.js`, `platform/workspace.js`, `core/creator.js`, `platform/creator.js`, `core/project-sync.js`, `server/projects.js`.

## Current models that must remain usable

| Model | Current purpose | Storage | Specialized behavior to preserve |
|---|---|---|---|
| Workspace project | Groups component recipes, code variants and versions | Browser-local `codely-ws-v1` | Component collections, Playground versions, JSON backup and local ZIP flows |
| Creator project | Website or funnel with pages, blocks, design tokens and revisions | Browser-local record plus explicit private account copy | Recovery draft, canonical compiler, Quality review, conflict reload/duplication and Blueprint export |

The models should not be silently coerced into one shape. Project Core should provide one summary and persistence vocabulary while retaining type-specific documents and editors.

## Proposed versioned frontend summary

```ts
type ProjectSummaryV1 = {
  contractVersion: 1;
  id: string;                 // canonical account ID when account-backed
  localId: string;            // stable device record ID
  ownerAccountId: string | null; // display/authorization hint only; server remains authoritative
  type: "component-workspace" | "website" | "funnel" | "application";
  title: string;
  updatedAt: string;
  revision: { id: string | null; number: number | null };
  persistence: {
    scope: "device" | "account" | "hybrid";
    state: "local-only" | "unsaved" | "saving" | "synced" | "offline" | "conflict" | "failed";
    lastLocalSaveAt: string | null;
    lastAccountSaveAt: string | null;
  };
  capabilities: {
    edit: boolean;
    accountSave: boolean;
    qualityCheck: boolean;
    exports: string[];
  };
  assets: Array<{
    id: string;
    kind: "image" | "font" | "document" | "other";
    scope: "embedded" | "device" | "account" | "external";
    status: "available" | "missing" | "unauthorized";
  }>;
  conflict: null | {
    localRevision: number | null;
    accountRevision: number;
    recoverableDraftId: string;
    actions: Array<"reload-account" | "duplicate-local" | "cancel">;
  };
};
```

## Frontend state rules

1. A device save changes `unsaved` to `local-only`; it must never display `synced`.
2. Account creation/upload requires an explicit confirmation and server-issued project/revision identifiers.
3. A confirmed server response changes `saving` to `synced` and records the returned revision.
4. Offline or failed account saves preserve the complete device draft.
5. HTTP 409 changes state to `conflict`; the UI must offer reload-account and duplicate-local. It must not silently overwrite either revision.
6. Account switching invalidates account summaries and in-flight writes before rendering the next account.
7. Export eligibility comes from the canonical compiler/compatibility response, never from a decorative frontend flag.

## Required Agent 01 interfaces

| ID | Interface | Frontend requirement | Acceptance criteria |
|---|---|---|---|
| PCR-001 | `GET /api/projects` summary response | Return owner-authorized summaries using the fields above or a documented mapping. | Two accounts receive disjoint project lists; no client-supplied owner ID affects authorization. |
| PCR-002 | `GET /api/projects/:id` | Return project document, revision and capabilities together. | Unknown/other-owner IDs fail closed without revealing metadata. |
| PCR-003 | Create/save | Require CSRF and base revision; return canonical ID/revision/timestamps. | Duplicate request is idempotent or safely rejected; stale revision returns 409. |
| PCR-004 | Conflict payload | Return current revision and allowed recovery actions without overwriting the local draft. | Reload and duplicate are independently accepted in browser tests. |
| PCR-005 | Asset manifest | Return authorized asset references and missing/dependency findings. | Preview and export name the same assets; private URLs are short-lived and owner-scoped. |
| PCR-006 | Export capability | Return supported formats, blockers and dependency manifest for the current revision. | Download remains disabled until a real artifact is returned and validated. |
| PCR-007 | Connectivity/session | Distinguish offline, expired session, forbidden and service failure. | UI gives retry/re-auth actions and retains unsaved work for every case. |

## Source ownership and integration

- Agent 01 owns schemas, APIs, authorization, persistence, migrations and compiler/export contracts.
- Agent 02 consumes the frozen summary/state contract in `platform/workspace.js` and `platform/creator.js` without adding another store.
- Agent 03 validates account isolation, conflicts, late-write protection, restart recovery and archive contents.
- Existing browser-local workspace and Creator recovery formats remain readable until an explicit migration contract is validated.

## Approval criteria

- Agent 01 documents the final field mapping and versioning/migration policy.
- Generic workspace and Creator fixtures both render through one summary interface without losing specialized fields.
- Storage destination, revision and sync state are visible before a destructive or remote action.
- Another-device continuation passes with synthetic accounts and a durable shared repository.
- No conflict path discards a local or newer account revision.
