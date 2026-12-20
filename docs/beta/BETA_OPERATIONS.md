# Controlled beta operations

Status: infrastructure recovered; **inactive by default**. This document does not authorize hosting, DNS changes, public deployment or invitations. Production remains on hold until the owner explicitly activates a reviewed beta environment.

## Security model

- Beta mode exists only when `CODELY_BETA=1`. With the flag absent or `0`, normal authentication behavior is unchanged.
- The beta uses a separate data directory outside the repository whose final folder name starts with `codely-beta`. Founder, production and ordinary development stores are refused.
- Public registration and commercial account creation/approval/renewal routes are closed server-side.
- Invitations pre-provision a synthetic member with a temporary scrypt-hashed credential. On first sign-in, the existing authentication flow requires the tester to choose a private password.
- Invitation codes expire at `CODELY_BETA_INVITE_END`; activated tester access expires at `CODELY_BETA_END` or its explicitly configured per-tester extension.
- Existing claimed tester UUIDs, password hashes, profiles and settings are preserved across restarts. Removing an invitation disables its tester record and revokes sessions; it does not delete the record.
- An administrator must be created interactively in the isolated beta store before activation. Existing role checks protect tester listing, disable/enable and password-reset operations. Commercial creation, approval and renewal remain blocked in beta mode.
- Provider keys, database credentials, payment credentials, founder paths, live AI, open signup and non-synthetic data settings make startup fail.
- Public client-preview routes and internal repository files are unavailable. Responses are `noindex`; `robots.txt` disallows crawling.
- Feedback uses only the separately configured HTTPS form. Codely does not fabricate or silently store feedback.

## Prepare an isolated local rehearsal

Use a private location outside Git, OneDrive and any founder directory. The examples are placeholders; inspect every resolved path before use.

```powershell
$repo = 'C:\path\to\codelyuilibrary'
$betaData = 'C:\CodelyPrivateData\codely-beta-rehearsal'
$inviteFolder = 'C:\CodelyPrivateData\codely-beta-invitations'

Set-Location -LiteralPath $repo
npm ci
npm run beta:init -- $betaData
npm run beta:invite -- 5 $inviteFolder
```

The private folder contains:

- `codely-beta-invites-PRIVATE.csv`: plaintext tester addresses and invitation codes. Share only one row with its intended tester.
- `codely-beta-env-PRIVATE.txt`: hashes for `CODELY_BETA_INVITES`. It does not contain plaintext codes, but remains private configuration.

Neither file belongs in Git, chat, logs, automated synchronization or public storage.

Create the isolated beta administrator before enabling beta mode. The tool prompts for the password without accepting it on the command line:

```powershell
$env:CODELY_DATA_DIR = $betaData
node tools/create-admin.js administrator@example.test
```

This administrator is not the founder identity and must never be created by copying a founder account store.

## Configure without activating publicly

Use ISO UTC timestamps and the hashes from the private environment file:

```text
CODELY_BETA=1
CODELY_BETA_START=<approved ISO UTC start>
CODELY_BETA_END=<approved ISO UTC standard access end>
CODELY_BETA_INVITE_END=<approved ISO UTC invitation expiry, no later than end>
CODELY_BETA_MAX_DAYS=30
CODELY_BETA_INVITES=<private generated hashes>
CODELY_BETA_EXTENSIONS=
CODELY_BETA_FEEDBACK_URL=
CODELY_DATA_DIR=<isolated codely-beta* folder>
CODELY_DATA_ENVIRONMENT=synthetic
CODELY_ALLOW_SIGNUP=0
CODELY_AI_PROVIDER=none
HOST=127.0.0.1
PORT=8080
```

`CODELY_BETA_EXTENSIONS` accepts `tester01=<ISO>;tester02=<ISO>`. Every extension must remain within `CODELY_BETA_MAX_DAYS`. It updates the server-enforced access date without changing UUIDs, passwords, projects or profiles.

Do not place a live provider key, database URL, payment key or founder data path in the same environment. Startup refuses them.

## Start and verify

Only start after confirming port 8080 is not owned by another agent or founder server:

```powershell
npm run start:beta
```

In another terminal:

```powershell
npm run beta:preflight -- http://localhost:8080
```

For a private tester check, set `BETA_TEST_EMAIL` and `BETA_TEST_SECRET` only in that terminal, run preflight, then clear both variables. Preflight never prints the secret and does not complete the required first-password change.

Manual acceptance must verify:

1. An invitation signs in only before its invitation expiry and requires a new password.
2. The activated member persists across server restart until access expiry.
3. Public registration, public previews and commercial account creation remain unavailable.
4. A member cannot access administrator APIs.
5. The isolated administrator can list, disable, enable and reset a tester through existing role-protected workflows.
6. Disabled, removed-invitation and expired testers cannot open protected content.
7. Regular development/founder stores remain unchanged.
8. Feedback opens only the approved HTTPS form when configured.

## Safe deactivation

1. Stop only the beta process you started.
2. Set `CODELY_BETA=0` or remove the flag from the isolated runtime configuration.
3. Preserve a private backup of the entire beta data directory and record its checksum before any cleanup.
4. Remove invitation variables from the runtime configuration. Do not delete tester records or invite files until retention and feedback review are approved.
5. Do not start a public or founder server against the beta store. For authorized post-beta administration, keep the server loopback-only, signup closed and AI disabled.

Changing source code, turning off beta mode or restarting the server must never silently select a founder or production data directory.

## Limitations

- The current JSON account store is appropriate only for a single isolated Node process. It is not cross-device or horizontally scalable persistence.
- Sessions are process-local and end on restart. Account and access records persist; sessions do not.
- Browser-local projects, favorites and settings are not made cross-device by this beta infrastructure.
- No payment processor, automatic billing, public deployment or paid provider is configured.
- A future hosted beta requires separate owner approval plus independent TLS, backup, restoration, availability and privacy acceptance.
