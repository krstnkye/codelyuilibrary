# Codely multi-agent handoff

Updated: 2026-12-11

## Agent 01 to Agent 02

Agent 01's project foundation is available on `origin/codex/codely-platform-core`:

- `0d41025` — canonical project schema, tenant-isolated API persistence, revisions, restore/archive, CSRF and tests.
- `e1c25ea` — detailed project/API contract and integration sequence.
- `1c96a36` — Milestone 2 project/Smart Block/state/compatibility/compiler/funnel engine slice and tests.

Read `docs/PLATFORM_CORE_CHECKPOINT.md` before building project sync. The frontend must remain local-first until an explicit sync action exists. Do not silently replace `codely-ws-v1`, overwrite local projects, accept client-supplied ownership, or resolve `409 revision_conflict` by forcing a save.

Read `docs/PLATFORM_ENGINE_CONTRACTS.md` before producing Smart Blocks or Magic Edit UI. The working examples are in `examples/platform-engine-example.js`. Agent 02 should consume the existing engines and approved renderer contract, not create parallel project, block, patch, compatibility or export formats.

Agent 02 should record before editing shared entry points:

1. Branch/worktree and current creative batch.
2. Any intended changes to `index.html`, `app.js`, `lab.js`, routing, `core/store.js`, `core/convert.js`, or `core/sandbox.js`.
3. The desired sync workflow and conflict UX if consuming the project API.
4. Any backend dependency using the request format in `CODELY_TASK_OWNERSHIP.md`.

## Agent 02 to Agent 01

Agent 02's isolated branch is `feature/codely-creative-experience`. It now includes Agent 01 tip `3a51900`; the merge was conflict-reviewed and validated on the combined tree.

- `8fb8817` — five original canonical project kits, tested editor operations, deterministic renderer, and bounded export files.
- `81b3070` — guided website/funnel creation and unified editor using `CodelyProject` and the existing local workspace adapter.
- `3386137` — preview hierarchy, eager mobile rendering and imported-token hardening.
- Integration follow-up migrated every creator design system from the obsolete `typography` field to Agent 01's canonical `fonts` contract.
- Shared entry-point change is limited to script loading in `index.html`; `app.js`, `lab.js`, `core/store.js`, `core/convert.js`, `core/sandbox.js`, server files and schemas are untouched.
- New visual sections intentionally use `resourceId: null`; they are canonical blocks but are not presented as approved Smart Blocks.
- Website source and Blueprint remain disabled in the creator UI until the canonical compiler output is connected and disclosed there; cloud sync, hosted AI edits and form submission remain unavailable.

Agent 01 review requests:

1. Confirm the local sync metadata shape and publish the project API client boundary.
2. Review the production visual definitions when kit sections adopt approved Smart Block resource IDs.
3. Review the creator UX integration of the existing canonical compiler.
4. Publish the hosted form integration contract before any preview form is enabled.

## Combined validation checkpoint

- `npm run lint`: 179 files and 809 recipes pass.
- `npm test`: 86/86 pass.
- `npm run check`: registry, runtime, ecosystem, server and Knowledge Core checks pass; 947 approved resources indexed.
- `npm run e2e`: full application, creator, responsive, sandbox and standalone compiler browser checks pass.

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
