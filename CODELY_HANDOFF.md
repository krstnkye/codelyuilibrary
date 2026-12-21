# Codely multi-agent handoff

Updated: 2026-12-20

## URC-01 integration preparation

Branch `codex/urc01-integration-preparation` starts from exact accepted candidate `d9b59e2195649b9cc027289cb2eb7336ae009466`. Run `npm run integration:preflight -- --base origin/main --candidate HEAD --expected d9b59e2195649b9cc027289cb2eb7336ae009466 --canonical origin/main --expected-components 2186 --expected-categories 57 --exclude 61dc65111d76bb1da8dfb76980aaa862c3b10af2` in a clean fetched checkout. A passing report prepares but does not authorize protected-main integration.

Current exact sequence: obtain explicit main-integration authorization; fetch again; verify the base has not moved; run the preflight and applicable validation; use the protected-branch/PR workflow without force-push; verify CI on the final SHA. Founder-local evidence must be gathered separately when the authorized computer is available. Beta stays inactive and production stays on HOLD.

## Controlled private-beta recovery

The implementation checkpoint is `codex/beta-infrastructure-recovery` / `fffb21b`, based on `f31e527`, and its validated handoff was integrated into `main` at `8707055`. It semantically adapts the old `8c333b1`, `adbbfdc` and `75b6eff` beta work instead of merging the divergent branch.

- Beta mode is off unless `CODELY_BETA=1` and every fail-closed setting is valid.
- The data directory must be a separately initialized, purpose-marked `codely-beta*` folder outside the repository. Founder, generic development and recovery stores are refused.
- Public signup and commercial account routes are closed. Existing current-auth administrators retain role-protected tester list, disable/enable and reset operations.
- Invitation credentials expire, first sign-in requires a private password, access expiration is server-enforced, and restarts preserve claimed UUIDs, hashes, profiles and settings.
- Validation at this checkpoint: 131/131 automated, 7/7 focused beta, lint, repository checks, complete maintained browser suite, and a beta-disabled isolated localhost:8080 health check.
- Beta activation, public hosting, TLS, physical invitations and real feedback collection remain unapproved and untested. Review `docs/beta/BETA_OPERATIONS.md` before any authorized rehearsal.

## Final master recovery checkpoint

The authorized `codex/codely-master-recovery` branch combines Agent 01 through `08a264d`, Agent 02 through `01ffb33`, selective Agent 03 reconciliation from `b3d2780`, the critical cancellation/provenance fixes at `c40ebf1`, the founder-recovered Agent 03 QA files at `ae74a9a`, Agent 02's final browser and accessibility contributions through `db89e55`, and Agent 01's complete Knowledge Core correction range through `c689321`. Current validation is 125/125 automated tests, 29/29 recovered contracts/HTTP checks, 21/21 adapted Agent 03 browser checks twice consecutively, repository checks with zero errors and zero registry/Knowledge warnings, and the complete maintained browser suite.

`main` is unchanged. Publish and review only the separate master recovery branch until the founder authorizes a merge. The website remains local-only; no hosting or public preview deployment is authorized.

## Knowledge Core correction contribution

Agent 01 completed the four formerly invalid Codely 2050 experiences on `codex/agent01-knowledge-core-corrections` from master commit `2b4a3d6`. Commit `ceef1cc` provides meaningful v2 definitions for Kinetic Type, Depth Map, Sound Garden and Topology, while retaining their truthful `prompt` status. The synchronized Knowledge Core now contains 953 approved resources with zero errors and zero warnings; automated validation passes 124/124. No recipe, platform UI or browser-acceptance file changed. Integrators should cherry-pick the contribution range from `2b4a3d6` through the final branch checkpoint and rerun the master gates.

## Current Agent 01 stabilization checkpoint

The latest recoverable backend work is on `origin/codex/agent01-ai-stabilization`, based on `9657a14` and pushed through `7a94ad9` before this documentation/export checkpoint. It adds shared hosted-AI admission controls, bounded tools, generated inventory integrity, approved-source AI Studio provenance, fail-closed project persistence and an explicit account-sync transport. See `CODELY_AGENT01_HANDOFF.md` and `CODELY_AGENT01_API_CONTRACTS.md`.

The next additive batch on the same branch supplies the AI-3 presentation contract, scoped Project Context Composer and compiler-backed complete Agent Pack. These are backend contracts only; Agent 02 still owns the product UI and must keep current non-compiler-ready Creator exports disabled.

Agent 03's reported branch/commit and transfer package are not available in local or fetched remote refs. The older sections below remain historical integration context; they do not override this verified checkpoint.

## Milestone 5 handoff and integration checkpoint

The validated Agent 01 client workspace foundation and contracts are integrated into `origin/main` at `5cdbb02`.

### Repository state

- Integrated baseline: `main` and `feature/codely-creative-experience` at `3c77ea8` before this documentation-only checkpoint.
- `origin/codex/codely-platform-core` (`ee21b71`) and `origin/codex/codely-frontend-stabilization` (`4e37f85`) are both ancestors of `main`; no remote agent commit is waiting to merge.
- The two local `main` checkouts and the Agent 02 worktree were clean and identical to `origin/main` before these handoff edits. No uncommitted product work was found.

### Validated product work

- **Milestone 3.5:** Agent 01's canonical project persistence, Project Brain, resource registry, Smart Block/compatibility/state/compiler foundations, Quality Engine, synchronized 809-record runtime catalog and security tests are integrated. Agent 02's frontend stabilization, recovery UX and truthful About positioning are integrated.
- **Milestone 4:** three website kits and two funnel kits open in the local-first Creator; page/section editing, content, design directions, colors, gradients, motion, responsive sandbox previews, undo, local revisions, recovery and bounded configuration/design exports work.
- **Milestone 4.5:** 42 reviewed prompts, bounded real-project/component context, concise/comprehensive previews, Markdown download, focused-change and continuation briefs, and component implementation-brief handoff work without hosted AI.
- **Milestone 5:** Agent 01's backend foundation is validated at `12b1692`: owner-scoped client workspaces, reusable Brand Vault profiles and briefs, exact-revision project links, expiring/revocable private previews, revision-bound feedback and approval events, audit history and professional handoff ZIPs. Agent 02 UI remains unimplemented.
- **About Codely:** complete and browser-validated with Kristine Danan / Socials by Tine, approved role and founder story, mission, vision, struggles/solutions, values, Codely Promise, AI-era positioning, original and AI-assisted audiences, truthful ecosystem status and working links.

### Relevant implementation

- Frontend: `platform/creator.js`, `platform/workspace.js`, `platform/prompts.js`, `platform/studio.js`, `platform/library.js`, `platform.css`.
- Project/client-adjacent engines: `core/project.js`, `core/project-state.js`, `core/project-brain.js`, `core/smart-block.js`, `core/compatibility.js`, `core/project-compiler.js`, `core/quality.js`, `core/creator.js`.
- Persistence/security: `server/projects.js`, `server/project-store.js`, `server/auth.js`, `serve.js`, `schemas/project.schema.json`, `schemas/project-brain.schema.json`.
- Resources/exports: `server/knowledge/`, `data/resource-registry.json`, `content/creative-kits.js`, `core/convert.js`, `core/zip.js`.

### Existing backend contracts

- Authenticated member sessions, immutable email, CSRF/origin checks and admin-managed access.
- Owner-derived, tenant-isolated project create/read/save/history/restore/duplicate/archive APIs with optimistic revision conflicts.
- Owner-only bounded Project Brain context; credential-like content is rejected.
- Canonical schema-v1 projects, structured edits, compatibility reports, deterministic standalone/Blueprint compiler and Quality Engine.
- Server-side AI provider boundary and read-only resource tools; live generation still requires an owner-configured provider key.

### Available Milestone 5 systems contracts

Read `docs/CLIENT_WORKSPACE_CONTRACTS.md` before implementing UI. It defines the schema-v1 client workspace, Brand Vault profile, creative brief, canonical project-link, hashed preview grant, feedback, approval, audit and professional handoff boundaries. Tenant isolation, stale revisions, exact historical revision rendering, revocation, token non-persistence and rate limits are covered by tests.

Still missing: binary asset upload/object storage, verified client accounts, team roles, multi-instance database persistence, Agent Packs and hosted forms/leads.

### Partial and temporary implementations

- Creator projects, Brand Kits, feedback-like notes and recovery remain browser-local under `codely-ws-v1`; account project APIs are not connected to the frontend.
- Creator kit blocks use `resourceId: null`; they are canonical blocks but not approved Smart Blocks. Creator source/Blueprint download therefore remains disabled even though Agent 01's reference compiler works.
- `CodelyQuality.audit()` is tested but not shown in the Creator export review.
- The project list/revision API uses protected atomic JSON files suitable for one Node process, not multi-instance production or agency teams.
- Prompt Markdown is a manual portable brief, not an Agent Pack or native external-agent integration.
- Application starter kits and authenticated client accounts are unavailable. Private capability previews, comments and approvals now have a tested server contract but no product UI.

### Security and known issues

- No confirmed open regression exists in the validated browser suite. The main known gaps are missing integrations, not hidden working features.
- Never expose previews publicly until preview grants, tenant checks, expiry/revocation and isolated rendering are tested with separate accounts.
- Never accept client-supplied ownership, silently resolve `409 revision_conflict`, expose `.data/`, place provider credentials in browser code or call display-only forms successful.
- Asset uploads, client PII retention, approval auditability, collaboration rate limits and backup/restore procedures remain undefined.
- The generated runtime is synchronized, but `index.html` still eagerly loads recipe files; incremental startup is not claimed.

### Exact continuation order

1. Implement Agent 02's private owner-only workspace against `docs/CLIENT_WORKSPACE_CONTRACTS.md`; keep client links private and prove two-account/revoked-link browser checks.
2. Connect the existing Creator to the authenticated project API with opt-in local-to-account sync and explicit conflict recovery.
3. Replace `resourceId: null` kit blocks with reviewed Smart Blocks; integrate Quality findings and canonical compiler output into one export review.
4. Add binary asset storage and a verified-client identity contract before claiming a full portal.
5. Add the Agent Pack manifest generator, then build the professional handoff selector against actual available files.

### Validation evidence

- `npm test`: 96/96 passed.
- `npm run check`: passed; 809 component records, 42 prompts and 949 approved resources; zero validation errors.
- `npm run e2e`: all authenticated app, Creator, prompt download, About links/themes/360px, sandbox and independent export checks passed with no console errors.

## Agent 01 to Agent 02

Agent 01's project foundation is available on `origin/codex/codely-platform-core`:

- `0d41025` — canonical project schema, tenant-isolated API persistence, revisions, restore/archive, CSRF and tests.
- `e1c25ea` — detailed project/API contract and integration sequence.
- `1c96a36` — Milestone 2 project/Smart Block/state/compatibility/compiler/funnel engine slice and tests.
- `7fdd408` — deterministic professional-project findings from `core/quality.js`, repaired reference exports and the consolidated readiness matrix.
- `faac935` — generated runtime registry, inventory and 57 chunks synchronized with all 809 recipe records, with source-drift and 2,000-record performance checks.

Read `docs/PLATFORM_CORE_CHECKPOINT.md` before building project sync. The frontend must remain local-first until an explicit sync action exists. Do not silently replace `codely-ws-v1`, overwrite local projects, accept client-supplied ownership, or resolve `409 revision_conflict` by forcing a save.

Read `docs/PLATFORM_ENGINE_CONTRACTS.md` before producing Smart Blocks or Magic Edit UI. The working examples are in `examples/platform-engine-example.js`. Agent 02 should consume the existing engines and approved renderer contract, not create parallel project, block, patch, compatibility or export formats.

Run `CodelyQuality.audit(project, registry, options)` before presenting a canonical project as ready to publish. Block download on errors, keep warnings and informational disclosures visible, and label heuristic findings as risks that need a browser check. The engine is intentionally UI-free so Agent 02 can integrate it into Builder, Studio, Blueprint or an export review without duplicating validation logic.

The generated runtime package now mirrors the 809-recipe source across 57 chunks. It remains deliberately disconnected from `index.html`; Agent 02 must claim the shared entry point and preserve routes, IDs and lazy-source behavior before replacing eager recipe scripts with `runtime-loader.js`.

Agent 02 should record before editing shared entry points:

1. Branch/worktree and current creative batch.
2. Any intended changes to `index.html`, `app.js`, `lab.js`, routing, `core/store.js`, `core/convert.js`, or `core/sandbox.js`.
3. The desired sync workflow and conflict UX if consuming the project API.
4. Any backend dependency using the request format in `CODELY_TASK_OWNERSHIP.md`.

## Agent 02 to Agent 01

Agent 02's isolated branch is `feature/codely-creative-experience`. It now includes Agent 01 tip `ee21b71`; the merge was conflict-reviewed and validated on the combined tree.

- `8fb8817` — five original canonical project kits, tested editor operations, deterministic renderer, and bounded export files.
- `81b3070` — guided website/funnel creation and unified editor using `CodelyProject` and the existing local workspace adapter.
- `3386137` — preview hierarchy, eager mobile rendering and imported-token hardening.
- Integration follow-up migrated every creator design system from the obsolete `typography` field to Agent 01's canonical `fonts` contract.
- Shared entry-point change is limited to script loading in `index.html`; `app.js`, `lab.js`, `core/store.js`, `core/convert.js`, `core/sandbox.js`, server files and schemas are untouched.
- New visual sections intentionally use `resourceId: null`; they are canonical blocks but are not presented as approved Smart Blocks.
- Website source and Blueprint remain disabled in the creator UI until the canonical compiler output is connected and disclosed there; cloud sync, hosted AI edits and form submission remain unavailable.
- Milestone 4.5 adds bounded real-project/component context to approved prompts, concise/comprehensive previews, real Markdown download, focused website-change and continuation briefs, and a component-detail implementation-brief handoff. These are manual portable instructions, not a claimed native agent integration.
- The About Codely page now uses the approved AI-era positioning and Kristine Danan / Socials by Tine identity, describes Codely as work by a fellow creator, names both original and AI-assisted audiences, and separates working ecosystem routes from future plans. All linked routes, themes and the 360px layout pass browser checks.

Agent 01 review requests:

1. Confirm the local sync metadata shape and publish the project API client boundary.
2. Review the production visual definitions when kit sections adopt approved Smart Block resource IDs.
3. Review the creator UX integration of the existing canonical compiler.
4. Publish the hosted form integration contract before any preview form is enabled.
5. Define the versioned Agent Pack generator/manifest contract recorded in `CODELY_INTEGRATION_CONTRACTS.md`; do not route around the canonical compiler or export engine.

## Combined validation checkpoint

- `npm test`: 94/94 pass.
- `npm run check`: registry, runtime, ecosystem, server and Knowledge Core checks pass; 809 components, 42 prompts and 949 approved resources indexed.
- `npm run e2e`: full application, creator, prompt composition/download, responsive, sandbox and standalone compiler browser checks pass with no console errors.
- Impeccable detector: no findings in the changed prompt and component-detail surfaces.

## Agent 02 continuation checkpoint

- Creator mutations now write bounded local recovery snapshots through the existing `codely-ws-v1` workspace; refresh restores them visibly, explicit Save clears them, and Discard returns to the saved project.
- The About page uses only approved founder information for Kristine Danan / Socials by Tine and states Codely's mission, vision, values and promise.
- Source/Blueprint remains disabled in the creator because current kit sections still use `resourceId: null`; the UI now names this Smart Block dependency accurately.
- Agent 01's Quality Engine remains owned by Agent 01 and was not recreated. Agent 02's next integration point is its committed browser contract, followed by production Smart Block IDs and canonical compiler export.

## Authorized integration checklist

- Fetch both branches and confirm clean worktrees.
- Review shared-file overlap and choose the target branch explicitly.
- Merge or cherry-pick without force-push; resolve only actual conflicts.
- Run `npm run lint`, `npm test`, `npm run check`, and `npm run e2e` on the combined tree.
- Smoke-test changed pages in all three themes and at 360px when UI files changed.
- Update the feature matrix, progress ledger, ownership registry and this handoff with the resulting commit.

No integration into `main` has been performed by Agent 01 under this handoff.

## Milestone 3.6A persistence handoff

The read-only audit at source `36eead418027e473573005b5e1c67e7e112e77a8` confirms that Codely is not yet a centralized cross-device application. Accounts, projects and client records use atomic JSON under `CODELY_DATA_DIR`; most creative workspace data is browser-local; sessions and AI allowances are process-memory. One non-test three-account store was located in the original authorized installation, but the founder identity and browser-local records require private confirmation. A two-account `.test` store is synthetic and must never migrate.

Agent 01's next authorized implementation dependency is founder approval for an isolated PostgreSQL adapter proof. Agent 02 will need truthful connection/synchronization/conflict states and account-scoped cache handling. Agent 03 should own independent migration-repeatability, two-instance, isolation, outage and backup/restore acceptance. No database, migration, deployment or application-code change was made in this batch.
