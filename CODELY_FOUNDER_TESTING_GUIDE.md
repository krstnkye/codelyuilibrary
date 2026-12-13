# Founder Testing Baseline 02

Date: 2026-12-13

## Local address

The integrated master server uses Codely's pinned address:

`http://localhost:8080`

It runs from the extracted `CODELY_MASTER.zip` source at the commit recorded in `Codely_Master_Manifest.json`, with a dedicated synthetic data directory. It does not read or overwrite the normal `.data` accounts and projects.

## Synthetic accounts

| Role | Email | Password |
|---|---|---|
| Admin | `founder-admin@codely.test` | `CodelyFounder!2026` |
| Member | `founder-member@codely.test` | `CodelyMember!2026` |

These credentials are local synthetic test data only and must not be reused in production.

## Start manually

From PowerShell:

```powershell
cd "C:\Users\kianj\OneDrive\Documents\ChatGPT\CODELY_MASTER"
$env:CODELY_DATA_DIR = "C:\Users\kianj\.codex\test-data\codely-founder-baseline-02-50fc008"
npm start
```

If dependencies are not already installed, run `npm install` once before `npm start`.

## Recommended evaluation

1. Sign in as the member and open Creator.
2. Create a website kit, edit content, save locally and refresh to confirm recovery.
3. Confirm creation of an account copy, edit it, and save a new revision.
4. Open Components, Prompts, Playground, Remix, AI Studio and About.
5. Export a supported project package and inspect the downloaded ZIP.
6. Switch among dark, midnight and light themes and test a narrow window.
7. Sign in as admin and inspect account search, pagination, access periods and responsive actions.

Hosted AI requires a server-side provider key. Without one, Codely must show deterministic/demo limitations rather than fabricate a provider response.

## Local-development policy

This testing installation is local-only. GitHub stores the authoritative source, but no Vercel, Netlify, Render, Railway or other public deployment is authorized. Do not expose the local server publicly or activate paid infrastructure without separate founder approval.

The current Knowledge Core contains 953 approved resources with zero Knowledge warnings. The component audit covers all 809 recipes and now reports zero errors and zero warnings; 300 recipes provide component-level reduced-motion handling. Independent Agent 03 acceptance and founder approval remain required before Milestone 3.5 is declared complete.
