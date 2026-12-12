# Founder data discovery

Date: 2026-12-12
Source checkpoint: `36eead418027e473573005b5e1c67e7e112e77a8`
Handling rule: no record was modified; no email, password hash, session token, private project or credential is reproduced here.

## Authorized locations inspected

- Original repository installation: `C:\Users\kianj\OneDrive\Documents\ChatGPT\CULibrary`
- Unified founder installation: `C:\Users\kianj\OneDrive\Documents\ChatGPT\CODELY_MASTER`
- Preserved master installations and packaging staging directories under the same `ChatGPT` directory
- Codely worktrees under `C:\Users\kianj\.codex\worktrees`
- Codely test data under `C:\Users\kianj\.codex\test-data`

The inspection looked only for the known account/project/client-workspace JSON filenames, SQLite/database files, Codely workspace exports and non-secret configuration presence.

## Findings

### Candidate founder data

`CULibrary\.data\accounts.json` is the only non-test Codely server store found on this computer.

- Store version: 1
- Records: 3 active accounts
- Roles: 2 administrators, 1 member
- Identifiers: all three are UUIDs
- Password format: all three use the current compatible scrypt parameters
- Activity signals: two records have a last-login timestamp; the member has an access-expiry value and a set display name
- Synthetic markers: none of the three addresses matched the repository's test/example conventions
- Related server data: no `projects.json` or `client-workspaces.json` exists beside this file

This is a strong candidate for the founder's earlier local account store, but it is **not yet confirmed** which account is the founder's canonical identity or whether both administrator records are intentional. No merge or replacement decision may be inferred from names alone.

### Synthetic founder-testing data

`C:\Users\kianj\.codex\test-data\codely-founder-baseline-02-50fc008\accounts.json` contains exactly two synthetic `.test` accounts: one administrator and one member. It is test-only and must never be imported into a founder or production database.

### Unified and preserved installations

The current `CODELY_MASTER`, previous preserved master directories, packaging staging folders and inspected worktrees contain no `.data` account/project/client-workspace store. Founder testing deliberately points at the external synthetic directory through `CODELY_DATA_DIR`.

### Browser-local data

No `codely-workspace-*.json` export was found in the authorized ChatGPT/Codely directories. Browser profile databases were not inspected because they combine unrelated private browsing data and were outside this assignment's directory scope.

Consequently, the existence and size of real local projects, favorites, collections, Brand Kits, AI history, Creator recoveries and Playground drafts on this PC remain unknown. They may exist under the `localhost:8080` origin in a particular browser profile. The laptop may hold a different set.

## Founder confirmation required

Before any migration dry run, the founder must privately confirm:

1. Which of the three candidate accounts is the canonical founder login.
2. Whether both administrator accounts should remain independent administrators.
3. Which browser profile is normally used on the PC and laptop.
4. Whether each device has unsynced projects or Brand Kits that must be retained.
5. Whether any older Codely folder exists outside the authorized locations inspected here.

Do not place the answers, email addresses or account hashes in GitHub documentation.

## Safe discovery procedure for the other device

On the laptop, an authorized operator should:

1. Record the exact repository URL, branch and commit without changing local files.
2. Check whether `.env` exists and report only whether `CODELY_DATA_DIR` is set—not provider keys or the full environment file.
3. Locate `accounts.json`, `projects.json` and `client-workspaces.json` only inside known Codely directories; record file hashes, sizes, versions and safe counts.
4. Report only role/status counts and one-way identifier fingerprints. Never print emails, hashes, tokens or project contents.
5. From Codely Settings in every used browser profile, make an explicit workspace export to a private encrypted backup location.
6. Record the browser profile label and export checksum separately; do not commit the export.
7. Stop if two files claim the same email with different UUIDs, the same UUID with different emails, invalid scrypt data, or conflicting project ownership.

## Current location status

- Existing founder account: **probable local candidate found; identity not yet confirmed**.
- Existing server projects/revisions: **not found on this PC in authorized Codely data directories**.
- Browser workspace data: **not located; requires explicit per-profile export**.
- Laptop data: **not inspected**.
- Shared/cloud database: **none configured**.
