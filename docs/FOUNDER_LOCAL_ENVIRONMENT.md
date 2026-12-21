# Founder local environment

This procedure starts the accepted local Codely application at `http://localhost:8080/` without placing founder records in Git, OneDrive or a replaceable source installation. It does not provide cross-device synchronization; the current JSON data environment remains device-local.

## One-time configuration

Use the authoritative repository and a verified external founder data directory. Do not point these variables at `.data`, a recovery copy, an agent fixture or an automatically synchronized folder.

```powershell
[Environment]::SetEnvironmentVariable('CODELY_FOUNDER_DATA_DIR', 'C:\private\codely-founder-data\founder-development', 'User')
[Environment]::SetEnvironmentVariable('CODELY_APPROVED_COMMIT', '<full independently accepted main commit>', 'User')
```

Open a new PowerShell window after changing user environment variables. The approved commit must be updated only after independent acceptance and authorized integration into `main`.

## Safe synchronization and startup

From the accepted `main` workspace:

```powershell
git status --short --branch
npm run doctor
.\START_CODELY.ps1 -Sync -CheckOnly
.\START_CODELY.ps1 -Sync
```

Or double-click `START_CODELY.bat` after the one-time configuration. The launcher:

1. verifies the authoritative GitHub remote;
2. optionally runs the existing fast-forward-only `npm run sync`;
3. requires a clean `main` checkout whose commit matches both `origin/main` and `CODELY_APPROVED_COMMIT`;
4. validates the external founder marker and confirmed account fingerprint without printing an identity or credential;
5. refuses beta, OneDrive, source, agent, test and temporary data directories;
6. refuses to replace an unknown process on port 8080;
7. starts Codely with explicit founder and source-revision metadata.

The terminal and Settings page show the branch, short commit, source state and safe data-environment label. Stop the server with `Ctrl+C` in the terminal that started it. Never terminate an unknown port owner.

## Backup before an accepted update

Use a private destination outside Git and synchronized folders:

```powershell
.\tools\backup-founder.ps1 -DataDir $env:CODELY_FOUNDER_DATA_DIR -BackupRoot 'D:\private-codely-backups'
```

The script validates founder mode, copies the store to a new timestamped directory and writes `SHA256SUMS.txt`. It never overwrites an earlier backup. Keep the backup encrypted and access-restricted according to the device policy.

## Rollback and recovery

- Source rollback: leave `main` unchanged. Create an isolated worktree at the previously accepted commit, set `CODELY_APPROVED_COMMIT` for that controlled session, and run `START_CODELY.ps1 -CheckOnly` before startup.
- Data recovery: never copy a backup over the live directory. Restore into a new restricted directory, verify every hash from `SHA256SUMS.txt`, mark and test it as a recovery environment, then request approval before switching the founder path.
- Browser-local projects and preferences require the Settings workspace export in addition to the server-data backup. Import is additive and must not overwrite existing records.
- A source update does not modify the external founder directory. A server restart ends process-local sessions but does not remove accounts.

## Troubleshooting

- **Wrong branch or commit:** do not force or reset. Preserve local work and use a clean `main` worktree.
- **Port 8080 occupied:** inspect the reported PID and process. Stop it only after confirming it is the intended Codely process.
- **Founder marker failure:** do not create or edit a marker manually. Use the verified backup/recovery procedure.
- **Login works on one device only:** local JSON stores are separate. Do not synchronize live authentication files through OneDrive. Shared cross-device accounts require the separately accepted centralized database migration.
