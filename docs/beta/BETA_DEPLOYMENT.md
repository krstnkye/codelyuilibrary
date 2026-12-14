# Codely seven-day private beta: deployment, invitations and shutdown

Branch: `beta/private-preview-7day` (built on Claude checkpoint `a021912`, which ports the Claude 2 interface onto Codex checkpoint `544b6fa`). Not merged into `main` or the founder master.

## 1. Why the current Render settings will not work

| Current setting | Problem | Use instead |
|---|---|---|
| Branch `codex/integration-claude02-components-2200` | No beta lock: "Request access" and admin sign-in are open, there are no tester accounts, and the Claude interface work is missing. Admin accounts can only be made from a shell, which Render's free tier does not have. | `beta/private-preview-7day` |
| Start command `npm start` | Runs `node serve.js . 8080`, which listens on 127.0.0.1:8080 only. Render cannot reach it and the deploy fails with "no open ports". | `npm run start:beta` |
| Build command `npm install` | Works, but also installs the Playwright test tool and runs install scripts. | `npm ci --omit=dev --ignore-scripts` (package-lock.json is committed) |

## 2. Render settings (free web service, Singapore)

Settings → Build & Deploy:

- Branch: `beta/private-preview-7day`
- Build command: `npm ci --omit=dev --ignore-scripts`
- Start command: `npm run start:beta` (runs `node serve.js` with no port argument, so the server uses Render's `PORT`; `npm start` hard-codes 8080 and must not be used)
- Health check path: `/healthz`
- Auto-deploy: Off

Environment (Settings → Environment). Do not add any other variables. The server refuses to start if it finds an API key, database URL, payment key or founder data path.

| Key | Value |
|---|---|
| `NODE_VERSION` | `22` |
| `CODELY_BETA` | `1` |
| `HOST` | `0.0.0.0` |
| `CODELY_DATA_DIR` | `/tmp/codely-beta` |
| `CODELY_TRUST_PROXY` | `1` |
| `CODELY_COOKIE_SECURE` | `1` |
| `CODELY_ALLOW_SIGNUP` | `0` (beta mode forces this anyway) |
| `CODELY_AI_PROVIDER` | `none` (beta mode forces this anyway) |
| `CODELY_DATA_ENVIRONMENT` | `synthetic` (beta mode forces this anyway) |
| `CODELY_BETA_START` | e.g. `2026-12-15T01:00:00Z` (9:00 AM Philippine time) |
| `CODELY_BETA_END` | e.g. `2026-12-22T01:00:00Z` (at most 7 days after the start) |
| `CODELY_BETA_INVITES` | the line from `codely-beta-env-PRIVATE.txt` (step 3), without the `CODELY_BETA_INVITES=` prefix |
| `CODELY_BETA_FEEDBACK_URL` | the Google Form link (step 4) |

Render provides `PORT` itself; the server reads it. Do not set `PORT`.

`render.yaml` in the repository holds the same settings if you prefer a Blueprint.

## 3. Create invitations (on your PC, not in a chat)

```
git fetch origin beta/private-preview-7day
git checkout beta/private-preview-7day
npm ci
node tools/beta-invite.js 25 %USERPROFILE%\Documents\codely-beta-private
```

This writes two private files in that folder:

- `codely-beta-invites-PRIVATE.csv`: one tester email (`tester01@beta.codely` ...) and invite code per row. Give each tester only their own row.
- `codely-beta-env-PRIVATE.txt`: hashes only. Paste the part after `CODELY_BETA_INVITES=` into Render.

The codes are never stored on the server, only their scrypt hashes. Keep one spare invite (for example the last one) for the preflight check in step 6.

To revoke a tester: delete their `testerNN=...` entry from `CODELY_BETA_INVITES` in Render and redeploy. Create a few more invites than you need up front; adding testers later means generating a new set and redeploying.

## 4. Create the feedback form (2 minutes)

1. Open https://script.google.com with the Google account that should receive feedback.
2. New project, paste `docs/beta/feedback-form.gs`, run `createCodelyBetaFeedbackForm`, allow access.
3. Copy the "Share this link" URL from the log into `CODELY_BETA_FEEDBACK_URL`.
4. Open the form once and submit a test answer, then delete that test response in the Responses tab.

The form collects no email addresses or names. Screenshots are shared as optional links, because Google Forms file uploads force testers to sign in to Google.

## 5. Deploy

Manual Deploy → "Deploy latest commit". The log should end with:

```
Codely is running at http://localhost:<port>
Data environment: Synthetic testing (synthetic)
Private beta: 25 invitations, open 2026-12-15T01:00:00.000Z to 2026-12-22T01:00:00.000Z
AI Studio: demo mode (AI is turned off (CODELY_AI_PROVIDER=none).)
```

If it says "Beta configuration refused: ...", fix the named setting and deploy again.

## 6. Pre-publication check (required before inviting anyone)

From your PC:

```
set BETA_TEST_EMAIL=tester25@beta.codely
set BETA_TEST_CODE=<that tester's invite code>
node tools/beta-preflight.js https://<your-service>.onrender.com
```

It checks HTTPS and HSTS, invitation sign-in, wrong-code refusal, closed admin, sign-up and public preview routes, private files, demo-only AI, noindex, the 7-day window and the feedback link. Invite testers only when it ends with `0 failed`. Then open the site on a phone and on a laptop, sign in with the spare invite, and submit one test answer through "Give feedback".

## 7. Inviting testers

Send each person a private message (not a group chat) with the template in `docs/beta/TESTER_INVITATION.md`. Each message contains the site link, their own tester email and invite code, and the beta dates.

## 8. Free-tier behaviour testers will notice

- After 15 minutes without visitors the service sleeps. The next visit shows Render's loading page for about a minute.
- Each restart wipes the temporary folder and all sign-in sessions. Testers sign in again with the same invite code. Saved projects from the beta are lost. The notice tells testers this.
- Render may restart a free service at any time.

## 9. Shutdown and cleanup

The server enforces the end date by itself: after `CODELY_BETA_END` every page answers "The Codely private beta has ended" and every sign-in is refused. To finish:

1. In Render, Settings → Suspend Web Service (or Delete Web Service) on the day after the end date.
2. Delete `CODELY_BETA_INVITES` from the environment if you keep the service.
3. Delete the private invite folder on your PC.
4. In Google Forms, set the form to "Not accepting responses" and download the responses (Responses → Link to Sheets).
5. The temporary data folder lived only on the Render instance; suspending or deleting the service removes it. No founder database or account was ever connected.

To end early, set `CODELY_BETA_END` to the current time and redeploy, or suspend the service.
