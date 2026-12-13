# Codely master reconciliation matrix

Updated: 2026-12-13

Candidate branch: `codex/codely-master-recovery`

Sources inspected:

- Founder environment stabilization: `bd029c9` and `4f8daba`, integrated as `e6e7b68` and `be48ab9`; private account data and backups remain outside Git.
- Agent 03 permanent QA foundation: published source through `8beb9c3940b849101257cb38baf375e8f3461eb9`, integrated selectively as `5eb9312`, `bbb7411` and `999c092`.
- Agent 02 Milestone 3.6 frontend sync: runtime `9f54585` and documentation `1c8cf18`, integrated as `63ba88c` and `48775de` without merging the branch's unfinished PostgreSQL ancestors.

- Agent 01: `08a264d65a8f67f984ad761098f1ebf15a1b17a1`
- Agent 02: `01ffb331b6c372bf5f47fa1d1e4fef48e4421ead`
- Agent 02 final acceptance: `f7e7cf0f8eb2d25e5a2d5d13125d37bb838d2e0e`, `e00be8065e309015e1a57e2498f2899274bf4667`, `dc84b8663db3428d29a05ffa5db5f8e41abcd8f7`
- Accessible Agent 03: `b3d2780bf1bd8cbe63202c0959582b7629905731`
- Recovered Agent 03 QA package: SHA-256 `4bbcb909a11182f09df8501abc295e0be36b034884c5762ee3c6d4aa9381d793`; all 12 supplied file hashes verified against `RECOVERY_MANIFEST.json`
- ChatGPT Batch 2 archive SHA-256: `98a06b5c013991b491abf3ec1e889462271027a1a38d6751a36e951ca0e3bc6d`
- ChatGPT Batch 2 patch SHA-256: `0a4b95e00dba240324b09b9cc381ba11e09ea1a50a0c2535313399b9b5c38a4e`

The current file hashes were compared with all 30 manifest `after_sha256` values. Only `server/projects.js` is byte-identical. Different hashes were reviewed semantically and are not treated as proof of either completion or regression.

| File | Batch 2 purpose | Integrated status | Evidence / decision |
|---|---|---|---|
| `.env.example` | Account and server AI allowance configuration | Superseded | Current adds enforcement, outcome reporting and restart/reset limitations. |
| `AGENTS.md` | Direct agents to authoritative scope and continuation | Semantically equivalent | Missing coordination sentence restored from Agent 03; current file also contains newer workflow rules. |
| `CODELY_ARCHITECTURE.md` | Record project-sync and AI architecture | Superseded | Current includes later AI-3, registry, compiler and Agent Pack architecture. |
| `CODELY_FEATURE_MATRIX.md` | Record feature status | Superseded | Reconciled for the Agent 01 + Agent 02 master candidate. |
| `CODELY_HANDOFF.md` | Transfer Batch 2 work | Superseded | Current handoff records later implementation and limitations. |
| `CODELY_INTEGRATION_CONTRACTS.md` | Publish project-sync and AI contracts | Superseded | Current adds versioned AI-3, Agent Pack, context, registry and client contracts. |
| `CODELY_MASTER_PLAN.md` | Preserve approved product scope | Superseded | Current contains later milestone and professional workflow scope. |
| `CODELY_NEXT_STEPS.md` | Record continuation | Superseded | Updated for the local master recovery candidate and missing Agent 03 checkpoints. |
| `CODELY_PROGRESS.md` | Record implementation and validation | Superseded | Preserves historical results and the later agent checkpoints. |
| `CODELY_TASK_OWNERSHIP.md` | Assign shared work | Superseded | Records the authorized master recovery integration without reopening obsolete locks. |
| `PRODUCT.md` | Product positioning | Superseded | Current retains later AI-era and professional positioning. |
| `README.md` | Explain architecture and operation | Superseded | Current documents the 809/57 runtime inventory and newer modules. |
| `core/project-sync.js` | Explicit account project transport | Superseded | Adds account revalidation, stale-result rejection, no blind write retry and late-success reporting. |
| `docs/AI_AGENT_PLAN.md` | Record AI phase state | Superseded | Current records AI-1/AI-2 safeguards, AI-3 contract and live-provider limitation. |
| `docs/CODELY_AI_ARCHITECTURE.md` | Document budgets and tools | Superseded | Current adds grounding, provenance, usage outcomes and structured response contracts. |
| `index.html` | Load `core/project-sync.js` | Semantically equivalent | Agent 02 integration loads the module in the required script order. |
| `platform.css` | Style account project controls | Superseded | Current Agent 02 workflow uses the existing responsive button/dialog system rather than Batch 2's separate sync panel classes. Browser validation remains required. |
| `platform/creator.js` | Account upload, save, conflict and recovery UX | Superseded | Current explicitly creates and saves account copies, preserves local backups, reloads conflicts and duplicates drafts. |
| `platform/studio.js` | Surface hosted-AI usage and contract state | Partial | Studio remains functional but does not yet consume every additive AI-3 usage/progress field. No older Batch 2 file was copied over it. |
| `serve.js` | Connect account usage and project API behavior | Superseded | Current includes project API hardening, account-scoped AI calls, additive responses and security fixes. |
| `server/ai-provider.js` | Shared account/server AI budgets | Superseded | Current uses concurrency-safe reservation, configurable enforcement, outcomes, cancellation, grounding and approved-registry provenance validation. |
| `server/ai/agent.js` | Bound tools and expose allowed operations | Superseded | Current retains four rounds/six calls and mode authorization; `c40ebf1` also prevents tool events or dispatch after late cancellation. |
| `server/project-store.js` | Prevent invalid or failed writes | Superseded | Current is atomic, fail-closed, revision-aware and supports exact-revision handoff. |
| `server/projects.js` | Validate project API mutations | Identical | Current SHA-256 equals Batch 2 `9d29979f8169fcc62a91f0ae22248807d9b0cb9594139e7b91e3c50ad27686ac`. |
| `tests/ai-provider.test.js` | AI budget coverage | Superseded | Current covers concurrency, server allowance, enforcement, cancellation, provider failure, grounding and provenance. |
| `tests/e2e.js` | Account-sync browser acceptance | Superseded | Agent 02 adds create/save/conflict/reload/duplicate and two-context account coverage. |
| `tests/knowledge.test.js` | Tool round/call and authorization coverage | Superseded | Current adds inventory consistency, mode restrictions, oversized batches and cumulative call limits. |
| `tests/project-sync.test.js` | Account transport coverage | Superseded | Current adds stale asynchronous result rejection, late-success reporting and conflict preservation. |
| `tests/projects.test.js` | Persistence failure and recovery | Semantically equivalent | Current exercises the same guarantees with later persistence and Project Brain cases. |
| `tests/server.test.js` | Two-account server acceptance | Superseded | Agent 03's current-contract two-account isolation, revision-conflict and draft-preservation test is integrated. |

## Classification

- Identical: 1
- Semantically equivalent: 3
- Superseded by newer implementation: 25
- Partial: 1
- Missing: 0
- Conflicting: 0
- Blocked: 0

## Agent 03 recovery status

Agent 03 checkpoints `70e497f`, `b2c553e` and `0526c45` and their Cloud archives remain unavailable. Their reported contents are not represented as inspected or integrated.

Agent 03's reported QA Git commit `6770902c03d48eaa027b04da2457ab20df3f5585` remains absent from the authoritative remote and accessible Git object databases. Its four essential QA files and eight historical reports were recovered from the founder-supplied archive and integrated semantically at `ae74a9a`; the independent contracts/HTTP suite passes 29/29. The archive explicitly records that its patch was reconstructed from pasted source, so it is evidence-equivalent at the file level, not a recovered original Git commit.

Agent 02 adapted `qa/agent03/browser.cjs` without weakening its requirements. The current master passes all 19 Creator and AI-2 gates with 0 failed, blocked or untested, while the maintained browser suite also passes.

Agent 02's final accessibility range (`86bceb9`, `db89e55`) is integrated as `7ce1449`, `15debf2`. It adds two reduced-motion requirements to the adapted harness, bringing it to 21 checks. The master passes all 21 twice consecutively, preserves normal animation timeline progression, validates reduced motion in component, AI Studio and Creator previews/exports, and reduces the component audit from 69 warnings to zero. Agent 02's documentation-only frontend audit `8a4c5e5` is preserved as `4be3ac3`.

## Knowledge Core correction integration

| Contribution | Classification | Integrated result | Verification |
|---|---|---|---|
| `codex/agent01-knowledge-core-corrections` / `c689321` | Integrated without product-code overlap | Four complete v2 prompt/Blueprint experiences, 953 approved resources and zero Knowledge warnings; Agent 02 recipes, platform UI and browser harnesses unchanged | 124/124 automated, 29/29 contracts/HTTP, 19/19 adapted browser, maintained browser suite, plus independent Agent 03 read-only review with no confirmed defect |
