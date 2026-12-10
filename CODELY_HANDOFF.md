# Codely multi-agent handoff

Updated: 2026-12-11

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

No branch-specific handoff is visible in Git yet. Agent 01 will not infer or duplicate Agent 02's active frontend work. Once Agent 02 publishes a handoff, Agent 01 should review its dependencies before starting the next shared contract.

## Authorized integration checklist

- Fetch both branches and confirm clean worktrees.
- Review shared-file overlap and choose the target branch explicitly.
- Merge or cherry-pick without force-push; resolve only actual conflicts.
- Run `npm run lint`, `npm test`, `npm run check`, and `npm run e2e` on the combined tree.
- Smoke-test changed pages in all three themes and at 360px when UI files changed.
- Update the feature matrix, progress ledger, ownership registry and this handoff with the resulting commit.

No integration into `main` has been performed by Agent 01 under this handoff.
