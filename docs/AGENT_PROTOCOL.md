# Codely development and agent synchronization protocol

This is the shared workflow for human contributors and every coding agent. Agent-specific files link here and retain the project-specific implementation rules in [AGENTS.md](../AGENTS.md). [README.md](../README.md) describes the architecture and product.

## Before starting a task

1. Read the repository instructions, this protocol, and any instructions scoped to the files you will edit.
2. Inspect the current branch, HEAD, staged, unstaged and untracked work. Fetch `origin/main` before deciding the task's baseline. Use `npm run doctor` and `npm run sync`, or equivalent recorded Git commands when dependencies or these scripts are unavailable.
3. Start new work in a dedicated branch or worktree based on fetched `origin/main`. If existing work has diverged, preserve it and review both sides before choosing an authorized integration. The synchronization command performs fast-forward updates only. Keep remote main, local main and the task HEAD distinct.
4. Review [the feature matrix](../CODELY_FEATURE_MATRIX.md), [progress tracker](../CODELY_PROGRESS.md), [task ownership](../CODELY_TASK_OWNERSHIP.md), [integration contracts](../CODELY_INTEGRATION_CONTRACTS.md) and [handoff](../CODELY_HANDOFF.md), plus the relevant product plans. Check open pull requests and recent commits for overlapping work. Claim the batch and shared files in the ownership record and record the starting revision. Coordinate any conflicting claim with its owner before editing.
5. Preserve existing features, account data, identifiers and other agents' work. Keep preparations and conflicting changes in separate worktrees, with individual commits that can be reviewed and recovered.

## Before declaring a task complete

1. Review the diff and validate actual behavior against the task's acceptance criteria. Run `npm run verify` and the applicable workflow-specific checks. Codely has no production bundling or static type-check step at this revision. The existing generator and registry checks are in `npm run check`. Run additional builds or type checks when the checkout provides them.
2. Verify the changed behavior on an authorized local instance. Use `npm run dev:sync` for the isolated loopback preview on port 8080 and `npm run e2e` for Playwright coverage when applicable. Record the served revision, URL, data mode and result. Verify the actual user-facing behavior in addition to the HTTP smoke test. Restart only the process you control when the change requires it.
3. Review dependency and schema changes before integration. Install locked dependencies when package metadata, the lockfile or runtime compatibility changes. Run applicable migrations only in the intended authorized environment after checking backup, compatibility, rollback and data ownership. Destructive migrations require separate explicit approval. The workflow never runs migrations automatically.
4. Update the [progress tracker](../CODELY_PROGRESS.md), release the task claim when appropriate, and update affected docs. Commit only task-related changes and publish the task branch to GitHub. Open a pull request to `main`. Integrate after required checks and applicable owner review or authorization, through GitHub's protected merge path. Never bypass review, branch protection, or force-push `main`.
5. After integration, fetch again. Fast-forward your clean local `main` and verify its full hash equals the freshly fetched `origin/main`. Confirm the remote contains the integrated result under the agreed merge strategy, refresh dependencies and any required authorized runtime configuration, and verify the merged application on localhost. A feature branch can include current main while its HEAD still differs. Record that distinction.
6. Publish a handover using `npm run handoff` or the same evidence fields. Include exact source and tested/integrated hashes, scope, tests and actual results, localhost URL and environment label, pending migrations, ownership and blockers. Report implementation, validation, published-for-review and integrated states separately. Mark unavailable GitHub, review, testing or runtime checks **BLOCKED** with their reason. Completion requires every applicable gate and fresh main synchronization.

## Commands

| Command | Behavior |
| --- | --- |
| `npm run doctor` | Fetches main and reports branch, local main, remote main, working-tree health, dependency state and loopback HTTP status. Exits nonzero for a dirty/outdated checkout or dependencies that need refresh. An idle port is normal. |
| `npm run sync` | Fetches main, checks for in-progress work, and fast-forwards the current clean branch only when there are no local commits to resolve. A topic branch that already includes remote main stays at its own HEAD. Refreshes dependencies with `npm ci --ignore-scripts` when required. |
| `npm run dev:sync` | Synchronizes, then starts a new localhost:8080 instance with disposable data and a temporary local member login. Runs a session-endpoint health check against the process it starts. Ctrl+C stops that instance. Use `npm run dev:sync -- --check` for a one-shot start and health check. |
| `npm run verify` | Runs lint, repository/generated-data checks, the unit suite, and an isolated HTTP smoke test. Pass `-- --browser` to add the maintained Playwright suite. |
| `npm run handoff` | Prints a fresh Git snapshot and a handover template. Fill in observed test outcomes and runtime evidence. |

The disposable preview uses its own temporary store and demo AI regardless of the working shell's founder settings. For an explicitly approved persistent founder setup, use the separate environment instructions available in that checkout. Keep account files, session data and credentials out of Git, sync folders and CI artifacts. Do not expose preview or founder data to another device or public network.

If an occupied port stops an operation, identify the listener and obtain permission from its owner before stopping it. If the tree is dirty, detached, in the middle of integration, or divergent from remote main, inspect it and use a clean isolated worktree or authorized manual reconciliation. Preserve original work. The tools never stash, reset, clean, push, force-merge, terminate other servers or apply migrations. A verified HTTP response alone does not establish feature acceptance.

## GitHub Actions failure recovery

1. Record the workflow run URL, exact head SHA, job name and failing step from GitHub before editing source. A workflow-level failure does not mean every setup or validation step failed.
2. Reproduce the same command locally from a clean checkout of that SHA. For the validation workflow, use `npm run verify -- --browser`; run narrower maintained or independent checks only to isolate the cause, never as a substitute for the complete gate.
3. Separate infrastructure blockers from product failures. Missing local browser or archive tooling is reported as blocked; it is not permission to skip browser behavior or ZIP-content assertions.
4. Preserve the failing assertion and trace the user-visible cause. Responsive checks must account for transient layout states as well as the settled layout. Do not increase waits, viewports or overflow thresholds to hide a defect.
5. Publish the correction on a topic branch, then verify the remote run for that exact SHA through the Actions run and job results. Local success alone is not a completed CI recovery.
6. If the GitHub CLI is unavailable, use the repository's public Actions run and jobs API or the web run page. Downloadable raw logs may require repository-administrator authorization; record that limitation and use job steps, annotations and an unchanged local reproduction as evidence.
