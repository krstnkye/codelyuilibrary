# Codely Local Provisional Integration

Status: local founder-review candidate only. Production and `main` remain unchanged; release remains **HOLD**.

## Source composition

- Base: unified rehearsal `cd15f51e13eb5647a334c6546cf9048a0b3c89fb`, which contains `e694dbfee1b45c72bf7253ec4ee5b547af21236f`.
- Phase 11.1: the production repairs and evidence from the `0c75144` line are represented by the semantically integrated commits already on the rehearsal (`633c5d5`, `e81d1a6`, `281fe7f`, `1e0a479`). The documentation-only `0c75144` commit is not an ancestor.
- Core Application: patch-equivalent motion (`132f875`), font (`37f28ef`) and enlarged-preview (`750439e`) repairs were already present. This branch adds the missing canonical ID, code-tab, command-menu, focus and reduced-motion repairs.
- Durable sign-out: the rehearsal already contains the durable sign-out implementation and route guard through `58359cf`, `fa1ddb8` and `8fbdf32`. The two final source deltas from the accepted `e690270` tree were reconciled without replacing newer shell/dialog/audio code.
- Inventory: 2,186 component IDs across 57 categories.
- Codex 03 preferred components: the exact 15 Codex 03 / 7 Claude 01 mapping is not available in the repository. No component implementation was guessed or silently replaced.

## Isolated local operation

`START_CODELY.ps1` and `START_CODELY.bat` use `.data/founder-review-isolated`, which is ignored by Git and separate from every existing founder account/project store. On first launch, the script securely prompts for a local-only administrator account and hidden password.

The launcher refuses to replace an existing port-8080 listener. It never stops an unrelated process.

## Integration guidance

Codex 01 should review this branch as a semantic candidate, not merge it wholesale into master. Compare the commits after `cd15f51`, retain authoritative newer backend files, and rerun authentication, maintained browser, repository, Quality Engine and Phase 11 acceptance suites.

Codex 03 should independently verify the three canonical IDs, 84 motion-control IDs, the 22 preferred-component mapping when supplied, responsive Phase 11.1 repairs, durable sign-out, code/export parity and the locally running smoke workflow.

## Validation recorded for this candidate

- `npm test`: 236/236 passed.
- `npm run lint`: 484 files and 2,186 recipes passed.
- `npm run check`: 2,186 components, 57 categories, 57 runtime chunks and 2,419 Knowledge resources; zero repository or Knowledge errors.
- `npm run e2e:auth`: all durable sign-out, session, redirect and account-boundary checks passed.
- `npm run e2e`: all maintained navigation, authentication, preview, customization, project, clipboard, file-download, ZIP-export, responsive, theme and accessibility checks passed with no console errors.
- The component-factory audit still exposes 937 review warnings. They were not hidden or reclassified as acceptance.

