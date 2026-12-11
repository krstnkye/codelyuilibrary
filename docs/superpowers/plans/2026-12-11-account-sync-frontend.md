# Account Sync Frontend Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add explicit, conflict-safe account project synchronization to the existing local-first Creator and deliver a reconciliable Agent 02 checkpoint.

**Architecture:** Load Agent 01's existing `CodelyProjectSync` client and keep all state in the current Creator record. Confirmed server links are written only after successful responses; local drafts and recovery snapshots remain independent. Agent 03 source is documented and compared but not merged.

**Tech Stack:** Vanilla ES5-style browser JavaScript, existing Node API, Playwright browser regression suite.

**Spec:** `docs/superpowers/specs/2026-12-11-account-sync-frontend-design.md`

## Global Constraints

- Do not modify backend routes, schemas, authentication, compiler or storage engines.
- Do not migrate or delete existing `codely-ws-v1` records.
- Do not enable Agent Packs for Creator blocks with `resourceId: null`.
- Do not merge this branch into `main`; Agent 03 owns consolidated integration.

## Review Focus

- An unconfirmed network write leaves the local draft and confirmed revision unchanged.
- A changed account invalidates the in-flight result.
- Conflict reload and duplicate each preserve one complete project.
- Refresh reopens the local project with its confirmed link intact.
- Sync controls remain keyboard accessible at 360px and across themes.

---

### Task 1: Explicit account copy and conflict UX

**Files:**
- Modify: `index.html`
- Modify: `platform/creator.js`
- Modify: `platform.css`
- Test: `tests/e2e.js`

**Interfaces:**
- Consumes: `CodelyProjectSync.createClient({ accountId })`, `create`, `save`, `get`, `duplicateDraft`.
- Produces: confirmed `record.sync = {serverId, revision, syncedAt}` and visible account-copy actions.

- [ ] Add failing browser assertions for opt-in, confirmed saves, conflicts, both recovery paths and local preservation.
- [ ] Run `npm run e2e` and confirm the focused assertions fail.
- [ ] Load `core/project-sync.js` and implement the minimal Creator consumer without changing the transport.
- [ ] Run `npm run e2e` and confirm the complete browser suite passes.
- [ ] Commit the validated workflow.

### Task 2: Consolidated frontend audit and contracts

**Files:**
- Create: `docs/AGENT02_CONSOLIDATED_FRONTEND_AUDIT.md`
- Modify: `CODELY_FEATURE_MATRIX.md`
- Modify: `CODELY_PROGRESS.md`
- Modify: `CODELY_INTEGRATION_CONTRACTS.md`
- Modify: `CODELY_NEXT_STEPS.md`
- Modify: `CODELY_AGENT02_HANDOFF.md`
- Modify: `CODELY_AGENT02_FRONTEND_CONTRACTS.md`

**Interfaces:**
- Consumes: executed browser evidence and Agent 03 handoffs at `50b1699`.
- Produces: exact status, dependencies, acceptance requirements and continuation point.

- [ ] Record every requested product area as available, partial, blocked or documentation-only.
- [ ] Record Agent 03's older baseline and preserve-only semantic reconciliation rule.
- [ ] Run documentation/whitespace checks and commit.

### Task 3: Final validation and sanitized transfer

**Files:**
- Create outside repository: requested ZIP, patch and manifest artifacts.

**Interfaces:**
- Consumes: final branch commit and committed handoff/contracts.
- Produces: sanitized runnable source, cumulative patch from `57a9887`, hashes and exact continuation instructions.

- [ ] Run `npm run lint`, `npm test`, `npm run check` and `npm run e2e`.
- [ ] Inspect downloaded project exports and scan the source archive for credentials/private data.
- [ ] Verify the patch applies cleanly to `57a9887`.
- [ ] Generate and inspect the complete transfer package.
