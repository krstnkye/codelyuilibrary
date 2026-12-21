# URC-01 main integration record

Status: integrated as the exact independently accepted application checkpoint. Controlled beta remains inactive. Production remains on HOLD.

## Immutable revisions

| Item | Revision |
|---|---|
| Previous `main` / rollback reference | `b5ad3e8aa39175e673e88fc6126be33a44b7a572` |
| Independently accepted candidate | `d9b59e2195649b9cc027289cb2eb7336ae009466` |
| Remote `main` after integration | `d9b59e2195649b9cc027289cb2eb7336ae009466` |
| Candidate and remote-main tree | `88a2e16d2fa63a289c3995b59f03a0b12b19f82a` |
| Integration preflight evidence branch | `26f962e99bc66af8259a3f452feb0b7e60b12d75` |
| Independent acceptance branch head reviewed | `3516e8c7f0305b804588265cbe76619d6b3d8cec` |

The update was a fast-forward of `main` to the exact accepted commit. No merge commit, conflict resolution, code rewrite or additional application change was introduced. The recovery foundation, Design Genome/Codely 2050 rehearsal, standalone audio checkpoint and other experimental branches were not included.

## Preflight and CI evidence

- The fail-closed preflight verified exact candidate identity, a clean fast-forward relationship, 2,186 unique registered component IDs, 57 categories, preservation of all 809 prior canonical IDs, and exclusion of the standalone audio checkpoint.
- Exact-candidate CI run [50751667487](https://github.com/krstnkye/codelyuilibrary/actions/runs/50751667487) passed Ubuntu, Windows and Chromium before integration.
- Post-push main CI run [50862555324](https://github.com/krstnkye/codelyuilibrary/actions/runs/50862555324) passed Ubuntu, Windows and Chromium on exact head `d9b59e2195649b9cc027289cb2eb7336ae009466`.
- Independent acceptance reported 250/250 unit tests, 208/208 Chromium assertions, 11/11 focused acceptance checks, 7/7 isolated beta checks and 4/4 Claude 02 UX checks on the exact candidate.

This is repository and cloud-CI evidence. It is not founder-localhost verification and it does not authorize beta activation or production deployment.

## Safe founder-PC synchronization and review

Perform these steps only when the founder's PC is available and the founder authorizes restarting its Codely server.

1. Record the Windows computer name, repository path, current branch/commit, `git status --short`, port 8080 listener PID/command line, and the safe data-environment label from `/api/auth/session`. Do not print account records, hashes, tokens or private paths in shared evidence.
2. Confirm that the founder data directory is external to the replaceable source checkout, is not inside a synchronization folder, contains the already verified marker and account store, and has an approved private backup. Do not create or alter a marker during source synchronization.
3. If the source worktree is dirty, stop. Preserve the changes on their existing branch or obtain owner direction; never stash, reset, clean or overwrite them automatically.
4. Run `npm run doctor`. Review all reported blockers before proceeding.
5. Run `git fetch origin --prune`, verify `git rev-parse origin/main` equals `d9b59e2195649b9cc027289cb2eb7336ae009466`, then use `npm run sync`. The synchronization command must remain fail-closed for dirty, divergent or outdated workspaces.
6. Install dependencies only through the repository's lockfile and normal project command when the doctor reports that refresh is required. Do not install system-wide software.
7. Confirm port 8080 ownership. Stop only the known older Codely Node process, with founder authorization; never terminate an unrelated listener.
8. Start persistent founder mode with `tools/start-founder.ps1`, passing the already verified external data directory or its approved `CODELY_FOUNDER_DATA_DIR` environment variable. Do not use `npm run dev:sync`, because that command intentionally creates disposable synthetic data.
9. Verify the terminal build revision, `/api/auth/session` safe environment label, beta inactive state, 2,186 IDs / 57 categories, signed-out protection, and the administrator login page.
10. The founder enters credentials directly through normal authentication. After successful sign-in, smoke-test representative library, customization, export, Creator/project and settings workflows without exposing private content in evidence.
11. Restart the same approved founder command and confirm authentication behavior, account identity, projects and settings persist. Codex must not impersonate the founder or request credentials.

## Founder-only gates still open

- Successful normal founder authentication on the intended physical computer.
- Preservation of the expected account UUID, role, projects, settings, customizations and private assets after restart.
- Confirmation that the founder-reviewed localhost process is serving the intended revision and verified founder environment rather than disposable synthetic data.
- Founder review of URC-01 behavior and explicit approval for any subsequent beta activation or production release.

## Rollback

Do not force-push, reset `main`, delete data or restore an application database as a source rollback.

If an application regression is confirmed, preserve evidence and create a reviewed rollback branch from current `main`. Revert the integrated commit range with normal Git history, run the required checks on the resulting candidate, obtain independent acceptance where application content changes, and merge through the protected integration workflow. `b5ad3e8aa39175e673e88fc6126be33a44b7a572` is the pre-integration source reference, not an instruction to overwrite a live workspace or private data directory.
