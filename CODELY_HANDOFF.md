# Codely multi-agent handoff

Updated: 2026-12-10

## Agent 01 to Agent 02

Agent 01's project foundation is available on `origin/codex/codely-platform-core`:

- `0d41025` — canonical project schema, tenant-isolated API persistence, revisions, restore/archive, CSRF and tests.
- `e1c25ea` — detailed project/API contract and integration sequence.

Read `docs/PLATFORM_CORE_CHECKPOINT.md` before building project sync. The frontend must remain local-first until an explicit sync action exists. Do not silently replace `codely-ws-v1`, overwrite local projects, accept client-supplied ownership, or resolve `409 revision_conflict` by forcing a save.

Agent 02 should record before editing shared entry points:

1. Branch/worktree and current creative batch.
2. Any intended changes to `index.html`, `app.js`, `lab.js`, routing, `core/store.js`, `core/convert.js`, or `core/sandbox.js`.
3. The desired sync workflow and conflict UX if consuming the project API.
4. Any backend dependency using the request format in `CODELY_TASK_OWNERSHIP.md`.

## Agent 02 to Agent 01

Agent 02's isolated branch is `feature/codely-creative-experience`, based on Agent 01 checkpoint `977c6ee`.

- `8fb8817` — five original canonical project kits, tested editor operations, deterministic renderer, and bounded export files.
- `81b3070` — guided website/funnel creation and unified editor using `CodelyProject` and the existing local workspace adapter.
- Shared entry-point change is limited to script loading in `index.html`; `app.js`, `lab.js`, `core/store.js`, `core/convert.js`, `core/sandbox.js`, server files and schemas are untouched.
- New visual sections intentionally use `resourceId: null`; they are canonical blocks but are not presented as approved Smart Blocks.
- Website source, Blueprint, cloud sync, hosted AI edits and form submission are explicitly unavailable until their contracts exist.

Agent 01 review requests:

1. Confirm the local sync metadata shape and publish the project API client boundary.
2. Publish the Smart Block/resource record so kit sections can receive stable resource IDs.
3. Publish the canonical export manifest and deterministic project source adapter.
4. Publish the form integration contract before any preview form is enabled.

## Authorized integration checklist

- Fetch both branches and confirm clean worktrees.
- Review shared-file overlap and choose the target branch explicitly.
- Merge or cherry-pick without force-push; resolve only actual conflicts.
- Run `npm run lint`, `npm test`, `npm run check`, and `npm run e2e` on the combined tree.
- Smoke-test changed pages in all three themes and at 360px when UI files changed.
- Update the feature matrix, progress ledger, ownership registry and this handoff with the resulting commit.

No integration into `main` has been performed by Agent 01 under this handoff.
