# Codely agent development and synchronization protocol

Status: mandatory. This is the canonical repository-wide policy for every human or AI coding agent. Agent-specific instruction files may add tool guidance, but they must link here and must not weaken this policy.

## Principles

- GitHub is the durable source-transfer mechanism. Files that exist only in an agent workspace are not published contributions.
- `main` is integrated through its configured branch-protection and review process. Work normally begins on a named contribution branch or isolated worktree.
- Never force-push `main`, discard uncommitted work, guess missing changes, resolve another agent's conflicts without authorization, or claim integration until the remote ref proves it.
- The founder data environment, synthetic tests and recovery copies are separate. Source synchronization must never copy, reset or package `.env`, `.data`, private uploads, account stores, backups or credentials.
- Localhost evidence identifies the exact source commit and data environment. A responsive port alone is not proof that the intended Codely build is running.

## Before every task

1. Read `README.md`, this file, the applicable agent instruction file and the current product/coordination records named in `AGENTS.md`.
2. Inspect `git status --short --branch`, the current commit, upstream, remotes and worktrees. Preserve unrelated or uncommitted work.
3. Claim the batch and shared files in `CODELY_TASK_OWNERSHIP.md` before editing.
4. Run `npm run sync`. It fetches the official remote, fast-forwards a clean local `main`, detects stale contribution branches and refuses to choose conflict resolutions automatically.
5. Review current implementations, progress, handoffs, ownership, integration contracts and relevant tests. Treat unavailable patches as blocked, not as permission to recreate them.
6. Create or use an isolated named branch/worktree. Identify shared-file overlap and dependency conflicts before editing.
7. Run `npm run doctor` to check Node, Git state, dependencies, staleness and the non-destructive localhost status.

If synchronization cannot complete because the tree is dirty, the branch is stale, access is denied or conflicts require judgment, stop and report the exact blocker. Do not stash, reset, overwrite or merge automatically.

## During a task

- Keep changes scoped to the claimed batch and preserve public routes, recipe IDs, storage keys and compatibility contracts.
- Commit coherent recoverable checkpoints. Fetch again before importing another contribution and before handoff.
- Never stop a process on port 8080 until its owner and command line are identified and the interruption is authorized.
- Dependency changes require an actual repository need, a lockfile update and `npm ci` validation.
- Database migrations must be versioned, reviewed and tested with isolated synthetic data. Synchronization tools never run migrations automatically.
- Record exact evidence; distinguish executed, skipped, blocked and unavailable validation.

## Before completion

1. Inspect the final diff and scan it for credentials, private records, generated drift and unrelated files.
2. Run `npm run verify`. When browser behavior is affected, also run `npm run verify:e2e`; run any domain-specific QA commands required by the ownership and integration records.
3. Commit only the task-related files, push the contribution branch and compare the local commit with the remote branch hash.
4. Integrate through the authorized protected-branch workflow. Never bypass required review or force-push. If direct integration is not permitted, report the published branch and integration blocker rather than claiming completion.
5. After authorized integration, fetch again and verify that local `main`, `origin/main` and the integrated commit agree.
6. Update `CODELY_PROGRESS.md`, relevant feature/acceptance records and `CODELY_HANDOFF.md` with commands, results, commit IDs, blockers and the next action.
7. Refresh dependencies only when the lockfile changed. Apply migrations only through a separately approved procedure.
8. Restart or refresh the development server only when needed and authorized. Run `npm run health`, then verify changed behavior at `http://localhost:8080` using the intended data environment.
9. Run `npm run handoff` as the factual skeleton for the final handover. Never state that localhost, GitHub or main was verified without actual evidence.

A task is fully complete only after implementation, applicable validation, publication, authorized integration, documentation and running-environment verification. Otherwise label it accurately as a published contribution, awaiting integration, blocked or partially validated.

## Commands

| Command | Behavior |
|---|---|
| `npm run sync` | Fetches/prunes `origin`; fast-forwards clean local `main`; detects stale branches and remote divergence without automatic conflict resolution. |
| `npm run doctor` | Checks Node 20+, Git/branch state, `origin/main`, installed dependencies and whether port 8080 is available or already serving Codely. |
| `npm run verify` | Runs lint, automated tests, repository checks and the optional build hook. |
| `npm run verify:e2e` | Runs the same verification plus maintained browser E2E. |
| `npm run health` | Requires a valid Codely response from `http://localhost:8080`. It does not start or stop any server. |
| `npm run dev:sync` | Runs safe synchronization and doctor checks, refuses to interrupt an occupied port, then starts the standard server on 8080. |
| `npm run handoff` | Prints a sanitized branch/commit/remote-status handover skeleton. |

## Recovery guidance

- Dirty tree: inspect `git diff` and `git status`; commit the owning agent's coherent work or ask its owner. Do not auto-stash or reset.
- Stale feature branch: inspect `git log --left-right origin/main...HEAD`; explicitly rebase or merge only with authorization, then rerun validation.
- Diverged `main`: stop. Do not merge or force-push; reconcile with the repository owner and branch-protection workflow.
- Missing dependencies: run `npm ci`; never silently edit the lockfile just to satisfy the doctor.
- Port 8080 occupied: identify the PID and command. Stop it only if it is the authorized Codely server for the current task.
- GitHub unavailable: preserve a clean local commit and a sanitized patch/bundle; report that publication and remote verification are blocked.
- Database or migration unavailable: keep production/founder activation disabled and report the exact isolated prerequisite.

## CI and release evidence

`.github/workflows/ci.yml` runs dependency installation, verification and browser E2E on pull requests and protected-branch updates. CI success is necessary but does not replace manual UX, founder-data isolation, independent acceptance or release authorization. Production remains governed by the current release gate and owner approval.
