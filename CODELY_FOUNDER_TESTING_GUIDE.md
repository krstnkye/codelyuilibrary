# Founder Testing Baseline 02

Date: 2026-12-12

## Local address

The isolated founder server uses:

`http://localhost:8081`

It runs from `codex/codely-master-recovery` with a dedicated synthetic data directory. It does not read or overwrite the normal `.data` accounts and projects.

## Synthetic accounts

| Role | Email | Password |
|---|---|---|
| Admin | `founder-admin@codely.test` | `CodelyFounder!2026` |
| Member | `founder-member@codely.test` | `CodelyMember!2026` |

These credentials are local synthetic test data only and must not be reused in production.

## Start manually

From PowerShell:

```powershell
cd "C:\Users\kianj\.codex\worktrees\codely-master-recovery\CULibrary"
$env:CODELY_DATA_DIR = "C:\Users\kianj\.codex\test-data\codely-founder-baseline-02-50fc008"
node serve.js . 8081
```

Use `npm start` for the normal pinned `http://localhost:8080` development environment. Port 8081 is only for this isolated founder baseline.

## Recommended evaluation

1. Sign in as the member and open Creator.
2. Create a website kit, edit content, save locally and refresh to confirm recovery.
3. Confirm creation of an account copy, edit it, and save a new revision.
4. Open Components, Prompts, Playground, Remix, AI Studio and About.
5. Export a supported project package and inspect the downloaded ZIP.
6. Switch among dark, midnight and light themes and test a narrow window.
7. Sign in as admin and inspect account search, pagination, access periods and responsive actions.

Hosted AI requires a server-side provider key. Without one, Codely must show deterministic/demo limitations rather than fabricate a provider response.
