# Founder synchronization evidence (redacted)

Audit date: 2026-12-20. This record intentionally excludes emails, UUIDs, password hashes, tokens, exact private data paths and project contents.

## Observed founder-laptop state

- The visible OneDrive checkout was on `claude/agent01-creative-studio-2186-integration` at `f423842`, not `main`.
- GitHub `origin` was the authoritative private Codely repository.
- Port 8080 was idle; no founder server revision was running to verify.
- The repository had numerous intentionally isolated worktrees for agent, QA, PostgreSQL and integration activity. Starting from an arbitrary one can serve an outdated or unaccepted revision.
- `CODELY_FOUNDER_DATA_DIR` was configured, while `CODELY_DATA_DIR` and `CODELY_DATA_ENVIRONMENT` were not set in the audited shell.
- The external founder directory was outside the repository and OneDrive. Its version-1 founder marker contained a confirmed account fingerprint and the account store contained three records. No identity or credential was read into this report.
- A recovery copy and a prior preview copy also existed. They must not be selected as the live founder store by inference.

## Root cause classification

Previously pushed changes could be absent from localhost because the visible workspace was an older feature branch, port 8080 had no running process, and the authoritative main branch had no safe runtime revision display. Multiple worktrees made the folder used to start the server materially important. GitHub publication alone does not change or restart a local process.

## Safeguards added for review

- Fail-closed founder/recovery/synthetic data-environment identification.
- Exact external founder path confirmation and confirmed-account fingerprint validation.
- Build branch, full/short commit and clean/changed state in the session contract, startup log and Settings.
- A Windows launcher that requires clean, accepted, synchronized `main` and refuses unknown port owners.
- A separate non-overwriting backup tool with SHA-256 manifest.
- Existing synchronization commands remain authoritative; no competing sync architecture was introduced.

## URC-01 boundary

This readiness work does not integrate or activate URC-01. After Agent 03 independently accepts an exact candidate and it is authorized into `main`, repeat `npm run doctor`, backup founder data, run `START_CODELY.ps1 -Sync -CheckOnly`, start the accepted commit, verify the session build/environment metadata, verify the reported component inventory and smoke-test the accepted functions. Production and beta remain inactive.

The remote currently exposes candidate `d9b59e2` and an Agent 03 acceptance branch through `e3dbfae`. Agent 03's current decision is controlled beta **NOT READY** pending founder-localhost and other documented gates. Those refs are evidence for the authorized integration owner; the founder workspace remains unchanged until the candidate is integrated into `main` under the established process.

## Executed synchronization evidence

- `npm run sync`: passed on a clean isolated worktree; dependencies matched the lockfile with no reported vulnerabilities.
- `npm run dev:sync -- --check`: passed against a disposable synthetic store. The health endpoint identified the exact topic branch and commit and labelled the store `Synthetic testing`; the process then stopped.
- `npm run verify -- --browser`: passed in one uninterrupted run — lint 270 files/809 recipes, repository/server/Knowledge checks, 137/137 automated tests, isolated health verification and all maintained browser assertions.
- `npm run doctor` and `npm run handoff`: confirmed a clean topic branch, current dependencies, matching local/fetched `main`, and no active localhost:8080 server.
- Read-only founder preflight: passed with a version-1 founder marker and three account records. No identity or sensitive field was emitted.

The repository still reports the pre-existing 69 component review warnings and four Knowledge warnings; this readiness batch neither suppresses nor reclassifies them.

## Exact URC-01 Windows verification

Verification date: 2026-12-21. Candidate: `d9b59e2195649b9cc027289cb2eb7336ae009466`. Machine label: founder laptop (`KEEYAHN`). This section contains no founder identity, account record, credential, cookie, session token or private data path.

- The normally visible checkout remained clean on its existing Claude branch at `f423842`; it was not switched, reset or updated. GitHub `main` remained `b5ad3e8`. Port 8080 was idle before the rehearsal.
- A new isolated worktree outside OneDrive was pinned to the exact accepted candidate. `npm ci --ignore-scripts` installed the locked dependencies under Node 26/npm 11 and reported zero vulnerabilities.
- `npm run verify -- --browser` passed on Windows: lint covered 522 files and 2,186 recipes; repository checks found 2,186 unique IDs across 57 categories, zero registry errors, and zero Knowledge errors/warnings; 250/250 automated tests passed; session health passed; the complete maintained Chromium suite passed.
- The candidate was launched through the repository's existing `npm run dev:sync` workflow on `http://localhost:8080`. Startup diagnostics identified source `d9b59e2`, PID 20808 and `Synthetic testing`; beta was off. Normal member authentication succeeded in Chrome and the loaded application visibly reported 2,186 components.
- A canonical 12-file standalone project was generated outside the repository. The entry-point SHA-256 was `9b74dc3657c9070c5e3f80038e9e55ca12ca479540a10ddbc0adc7b28384969f`.
- Windows Chrome rendered the standalone home page directly from `file://`, including styles. Root-relative links then resolved outside the export directory, so direct-file multipage navigation is not complete and is not accepted as the supported workflow.
- Serving the same export over loopback HTTP rendered the home page and navigated successfully to `/features/`. Local HTTP is the verified multipage launch procedure for this export format.
- The review server uses a disposable generated account store and disposable member account. It does not read or modify the founder account store. Its data is removed when the `dev:sync` process is stopped.

This closes the missing exact-candidate Windows/localhost execution evidence. It does not authorize integration into `main`, beta activation or production deployment. The remaining controlled-beta gates and founder approval remain governed by Agent 03's acceptance record.
