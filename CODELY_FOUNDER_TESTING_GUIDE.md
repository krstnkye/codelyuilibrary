# Founder Testing Baseline 02

Date: 2026-12-13

## Local address

The integrated master server uses Codely's pinned address:

`http://localhost:8080`

It runs from the extracted `CODELY_MASTER.zip` source at the commit recorded in `Codely_Master_Manifest.json`. Founder testing uses an explicitly approved external directory through `tools/start-founder.ps1`; that directory, its marker, accounts and sessions are never included in source archives or Git.

## Data environments

- **Founder:** stable private external records, normal authentication, explicit founder marker and startup guard.
- **Recovery:** restricted working copy used only for authorized identity verification or restoration drills.
- **Synthetic/test:** disposable records used by automated acceptance. They are never a fallback for founder mode.

The Settings screen and `/api/auth/session` expose only the safe active-environment label. They never expose the private path or account records. Server sessions are intentionally process-memory, so a restart requires normal sign-in; it does not remove the account.

## Start manually

From PowerShell:

```powershell
cd "C:\Users\kianj\OneDrive\Documents\ChatGPT\CODELY_MASTER"
.\tools\start-founder.ps1
```

The private founder path is supplied by the local environment or the script's `-DataDir` option; do not put it in Git. The launcher validates Node.js, branch/source state, the marker, account fingerprint and port 8080 before starting. If dependencies are not already installed, run `npm ci` once.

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
