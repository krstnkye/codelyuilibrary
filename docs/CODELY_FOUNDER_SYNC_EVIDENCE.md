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
