# ChatGPT Engineering Batch 2 reconciliation

Updated: 2026-12-11

Baseline archive: `Codely_Full_Updated_Batch_2.zip` (`98a06b5c013991b491abf3ec1e889462271027a1a38d6751a36e951ca0e3bc6d`), based on `a5a0471`. Current source: Agent 03 branch based on official `main` at `e561208`.

Hash comparison found 1 identical file, 29 different files and 0 missing files. A different hash is not treated as proof of integration; each row below records the semantic result.

| File | Batch 2 purpose | Status | Current implementation and difference | Consequence / corrective action | Owner | Regression evidence required |
|---|---|---|---|---|---|---|
| `.env.example` | Document account AI allowance | Superseded | Current adds the enforcement switch and clearer reset/account scope notes. | Keep current. | Agent 01 | AI allowance configuration tests. |
| `AGENTS.md` | Point agents to master plan and continuation status | Partially integrated | Current has the multi-agent workflow but omits Batch 2's explicit master-plan/next-steps sentence. | Restore the missing instruction in a documentation-only checkpoint. | Agent 03 | Lint and documentation review. |
| `CODELY_ARCHITECTURE.md` | Record Batch 2 project-sync/AI architecture | Superseded | Current includes newer AI-3, resource integrity and Agent Pack architecture. | Keep current; do not restore historical status. | Agent 01 | Contract-to-code review. |
| `CODELY_FEATURE_MATRIX.md` | Mark Batch 2 feature status | Superseded | Current distinguishes later validated, partial and blocked features. | Keep current. | Agent 03 | Evidence links remain accurate. |
| `CODELY_HANDOFF.md` | Transfer Batch 2 work | Superseded | Current includes later Agent 01 implementation and limitations. | Keep current; retain Batch 2 as historical input only. | Agent 03 | Git/checkpoint references resolve. |
| `CODELY_INTEGRATION_CONTRACTS.md` | Publish project sync and AI contracts | Superseded | Current adds AI-3, Agent Pack, context, resource and client contracts. | Keep current. | Agent 01 | API contract tests. |
| `CODELY_MASTER_PLAN.md` | Preserve approved scope and vibe-coder audience | Superseded | Current contains later milestone and professional workflow scope. | Keep current; no roadmap rollback. | Product owner | Documentation review. |
| `CODELY_NEXT_STEPS.md` | Record Batch 2 continuation | Superseded | Current points to Agent 02 integration and Agent 03 reconciliation gates. | Keep current. | Agent 03 | Compare with ownership/progress. |
| `CODELY_PROGRESS.md` | Record Batch 2 test/status claims | Superseded | Current records later 118-test and inventory evidence. | Keep current and preserve historical claims as historical. | Agent 03 | Fresh commands recorded. |
| `CODELY_TASK_OWNERSHIP.md` | Assign Batch 2/shared files | Superseded | Current records later Agent 01 and Agent 03 branches and locks. | Keep current; do not revive obsolete locks. | Agent 03 | Worktree/ref inspection. |
| `PRODUCT.md` | Update product positioning | Superseded | Current contains later professional and AI-era positioning. | Keep current. | Product owner / Agent 02 | Copy review. |
| `README.md` | Explain Batch 2 architecture and operation | Superseded | Current documents 809/57 inventory, current providers and newer modules. | Keep current. | Agent 01 | Commands and counts remain executable. |
| `core/project-sync.js` | Explicit opt-in account project transport | Superseded | Current preserves the API and adds post-request account validation, stale async rejection and safer metadata handling. | Keep current. | Agent 01 | `tests/project-sync.test.js`. |
| `docs/AI_AGENT_PLAN.md` | Record Batch 2 AI phase status | Superseded | Current records later AI-1/AI-2 safeguards and open live-provider limitations. | Keep current. | Agent 01 / Agent 03 | Test and feature references. |
| `docs/CODELY_AI_ARCHITECTURE.md` | Document account budgets and tools | Superseded | Current adds grounding, provenance, usage outcomes and AI-3 contract details. | Keep current. | Agent 01 | AI provider/agent tests. |
| `index.html` | Load `core/project-sync.js` for Creator | Blocked by Agent 02 ownership | Current does not load the module because the corresponding Creator UI is not integrated. | Agent 02 must claim script order and integrate the complete workflow; do not add a dead global alone. | Agent 02 | Creator account-sync browser journey. |
| `platform.css` | Style account project controls | Blocked by Agent 02 ownership | Current lacks Batch 2 account-sync styles; the same Batch 2 diff also contains About styles already superseded elsewhere. | Port only account-sync styles with the actual UI. | Agent 02 | Three themes and 360px checks. |
| `platform/creator.js` | Explicit upload, account retrieval and conflict recovery UI | Blocked by Agent 02 ownership | Current remains local-first and contains no account-sync caller. Backend transport is available and newer. | Semantically port the workflow against current Creator; never replace the file wholesale. | Agent 02 | Two-account create/get/save/conflict/recovery tests. |
| `platform/studio.js` | Surface hosted-AI usage/contract state | Blocked by Agent 02 ownership | Current Studio does not consume the newer additive AI-3 contract. | Integrate current contract rather than the older Batch 2 shape. | Agent 02 | Success, cancellation, provider failure and allowance UI tests. |
| `serve.js` | Connect account usage and project API behavior | Superseded | Current includes account-scoped AI provider calls, additive AI-3 responses, project API hardening and favicon/security fixes. | Keep current. | Agent 01 | Server and AI tests. |
| `server/ai-provider.js` | Shared account/server AI budgets | Superseded | Current adds concurrency-safe reservation, enforcement configuration, outcome counters, cancellation, source grounding, compatibility and provenance validation. | Keep current. | Agent 01 | Budget concurrency and grounding tests. |
| `server/ai/agent.js` | Bound tool rounds/calls and expose allowed tools | Superseded | Current retains limits and authorization and adds AI-3 progress events. | Keep current. | Agent 01 | Knowledge/orchestrator tests. |
| `server/project-store.js` | Prevent failed writes and invalid revisions | Superseded | Current preserves atomic publication/fail-closed behavior and adds exact revision retrieval for professional handoff. | Keep current. | Agent 01 | Project persistence and client workspace tests. |
| `server/projects.js` | Validate project API mutations | Identical | Current SHA-256 exactly matches Batch 2. | No action. | Agent 01 | Existing server tests. |
| `tests/ai-provider.test.js` | Cover shared account AI budgets | Superseded | Current expands to concurrency, server allowance, enforcement, cancellation, provider failure, grounding, provenance and compatibility. | Keep current. | Agent 03 | Test remains green. |
| `tests/e2e.js` | Browser-test account-sync UI | Partially integrated / blocked | Current has broader product browser coverage but Batch 2 account-sync UI checks are absent because the UI is absent. | Port acceptance cases only after Agent 02 integrates the workflow. | Agent 02 / Agent 03 | Two accounts, conflict choices, refresh and failed-save recovery. |
| `tests/knowledge.test.js` | Bound tool rounds/calls and reject unknown tools | Superseded | Current adds generated inventory consistency and stronger mode/oversized/cumulative execution coverage. | Keep current. | Agent 03 | Test remains green. |
| `tests/project-sync.test.js` | Validate explicit account transport | Superseded | Current adds stale asynchronous result rejection and revision-conflict preservation to Batch 2 coverage. | Keep current. | Agent 03 | Test remains green. |
| `tests/projects.test.js` | Validate persistence failure/recovery | Semantically equivalent | Test cases are equivalent; current differs only trivially in formatting/line placement. | Keep current. | Agent 03 | Test remains green. |
| `tests/server.test.js` | Add two-account Creator/server acceptance | Partially integrated | Current retains API/security tests but omits Batch 2's two-account combined acceptance; unit isolation coverage exists elsewhere. | Reintroduce a current-contract two-account server acceptance test without duplicating lower-level tests. | Agent 03 | Synthetic accounts, cross-account 404/403 behavior, draft preservation and revision conflict. |

## Result

- Identical: 1
- Semantically equivalent: 1
- Superseded by newer implementation: 21
- Partially integrated: 3 (`AGENTS.md`, `tests/e2e.js`, `tests/server.test.js`)
- Blocked by Agent 02 ownership: 4 (`index.html`, `platform.css`, `platform/creator.js`, `platform/studio.js`)
- Missing: 0
- Conflicting production implementations: 0

No Batch 2 file should be copied wholesale into current source. The next independent Agent 03 corrections are the missing coordination instruction and a focused two-account server acceptance test. Frontend work waits for Agent 02 source and ownership.
