# Beta frontend recovery

**Engineering candidate for independent QA. Beta stays inactive.**
Branch `codex/beta-frontend-recovery` starts at
`6c9a7d1753bed0c882c51796904bbca982f880e8`, the separate export repair
from `c33604a6ccd0025806b481eef6cc2f1472ff31a0`. The 30-day branch
and the frozen seven-day branch are separate controls. The accepted
URC-02 retry implementation is outside this branch.

## What the evidence establishes

[Codex 03's reacceptance gate](https://github.com/krstnkye/codelyuilibrary/blob/d6aea4e6c155ac0bbd43c13a5873741589cfe6cc/docs/quality/acceptance/BETA_30_DAY_TARGETED_REACCEPTANCE.md)
requires durable project, workspace, profile and revocation evidence.
The same-SHA restore passed on a quiescent copy. An incompatible
seven-day startup rewrote copied accounts. Session cookies expired on
restart. Do not start the older runtime against the newer store.

The recovery browser fixture uses fresh synthetic accounts, a fixed UTC
clock and separate child processes on the same loopback address. It creates
two Creator revisions, a linked client workspace and a profile photo.
Another tester cannot retrieve the server records. Restart with the same
directory invalidates cookies. The owner signs in again and verifies the
photo, project revision and client workspace link. The revoked tester
cannot sign in. Reopening the local editor restores the unsaved draft.
The workspace and profile verification uses authenticated HTTP contracts
inside the browser. It does not establish a Professional Client Mode UI.

## Frontend repairs and boundaries

- The browser store rolls back failed mutations to its last committed
  snapshot. It rejects a stale tab's write when the persisted snapshot
  differs, and blocks replacement of an unreadable workspace. It does
  not provide multi-tab atomic transactions. Generic workspace data
  remains browser-local and must be treated as shared-device data.
- Creator shows an explicit unsaved warning when browser storage fails.
  Keep the editor open and export before reloading. A successful save
  commits project content, account link and recovery removal together.
  Account-copy actions stop when local storage is unavailable.
- A lost response after a real server commit requires review before
  retry. Reload retained the pending state and no duplicate write was
  dispatched. There is no server idempotency contract. If browser
  storage also fails, the pending warning may only survive in the tab.
  Check the remote revision manually before retrying.
- The Creator route and prompt project picker use the available account
  owner ID. Old unowned browser records have no trustworthy ownership
  evidence and need an approved migration. Do not treat shared browser
  storage or locally exported workspaces as tenant-isolated.
- An expired session displays a sign-in explanation after the session
  watcher observes a missing user. The frontend does not replay project
  writes. A changed identity forces reload. Profile updates check the
  responding owner and a CSRF refresh cannot silently retry under a
  different identity. The restart session policy still requires approval.
- External feedback opens a separate form. Only that form can confirm
  submission. The test intercepted the destination and made no submission.

## Reproduction and measurements

Run `npm ci --ignore-scripts`, `node --test --test-concurrency=1`,
`npm run lint`, `npm run check`, `npm run qa:registry`, `npm run e2e`,
`node tests/e2e-recovery.js`, and
`node --test --test-concurrency=1 tests/beta.test.js tests/beta-http.test.js`
on an isolated checkout. Set CHROME_PATH to the installed Chromium executable.
The restart test creates and deletes only its own temporary synthetic directory.
Run `node qa/agent03/search-heldout-acceptance.cjs` for ranking coverage.

Windows engineering results include 169 unit tests, 176 maintained browser checks, 11 beta checks,
six recovery groups, 6 search tests and 12 held-out checks. Registry
validation retained 2,186 IDs and 57 categories with two duplicate
Knowledge ID warnings. No component recipes were changed.

The registry now computes term variants once per query and tokenizes
category, group and tags once per record. Five runs of 50 queries against
the same synthetic 2,000-record fixture took 204, 167, 164, 162 and
180 ms before and 89, 63, 66, 70 and 59 ms after. The ordered result
digest, including 20 real queries, matched
`38a10ecd59241c271c51f1f1a46b8acd3fd97be23ac540a71a78154428ddf48b`.
Knowledge build was 468 then 467 ms. Existing budgets are unchanged.

With Chromium CPU throttling set to 4×, three sets of twenty queries
across five repeated search phrases took 663, 569, 532 ms before and
436, 259, 288 ms after. Single observations for route-to-visible catalog
were 1,493 and 1,027 ms. Route-to-sandbox source for Neon Glow Button,
Plus Icon FAQ and a repeat visit took 591, 295, 225 ms before and
389, 236, 211 ms after. These are local samples under variable load,
not proof of a rendering improvement or hosted capacity. The prior
20-worker single-core failures remain open for infrastructure review.

## Export and release handoff

The actual synthetic SaaS ZIP had SHA-256
`eba93c0853ee7cbb975c311c138861a7527ef878c75507a4f2be83d6713b52e4`.
The edited headline rendered over HTTP and from disk. The planning
marker occurred only in project.json. Keep the working archive private.
The Neon Glow Button preview, CSS clipboard and offline HTML preserved
the selected accent. Remix and Studio downloads and code inspection
remain within the previously documented limits. Placeholder navigation
still prevents a multipage readiness claim.

Proposed tester wording pending founder approval. “Download the ZIP and
extract it before opening any files. For a website, serve the extracted
folder at the root of a local static server. Check every link. Do not
publish project configuration or planning files. Offline use is limited
to tested self-contained components. External assets need a connection.”
See [the updated export gate](https://github.com/krstnkye/codelyuilibrary/blob/7ec615749de7fc895ad3ed397d9de1470a8e36ac/docs/quality/acceptance/EXPORT_SCOPE_VERIFICATION.md).
These Windows results apply only to this engineering candidate.

Codex 01 must confirm durable storage, rollback, cold-start error
responses, restart-session policy and authorized feedback retention.
The original individual expiry denial contained renewal wording. The
[scope follow-up](FRONTEND_SCOPE_FOLLOWUP.md) corrects the login UI.
The global
cutoff returned 410. An actual storage reset cannot be repaired by a
browser cache. Codex 03 should recheck the exact integrated SHA with
the controlled restart, inaccessible storage, stale tab, lost response,
owner switch and actual export workflows. Verify the operator's backup
and rollback drills separately. No beta activation or deployment is implied.
