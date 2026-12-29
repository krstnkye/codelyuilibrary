# URC-02 historical retry reconciliation

Status: isolated candidate, production HOLD. Application source is **PR #11** at
`7d9a55a9a02171b610c9ff0ed0038c5a6176b60a`. Its parent chain is the
rejected application-health candidate `6205fcf` -> Codex 02 repair `4ba8f7b`
-> contract refinement `7d9a55a`. PR #12 at `a094308` shares the rejected
base and modifies the same retry path; it is superseded, not combined.

## Decision

| Boundary | PR #11, canonical | PR #12, superseded |
| --- | --- | --- |
| Historical retry | Appends a labeled new turn containing the selected original prompt. The earlier failure remains visible as “Retried below”; completed newer exchanges stay in order. | Appends a labeled user turn, but relies on the older shared request lifecycle. |
| Latest retry | Reuses the failed response slot. | Appends another user turn. |
| Request ownership | One active request owns status lookup and stream; Stop, New Chat and late replies cannot overwrite a later turn. | Codex 03's expanded probe found competing sends could submit the newer prompt twice and Stop could leave the historical retry disabled. |
| History and recovery | Bounded completed exchanges plus the selected prompt; original context and mode; account-scoped same-tab sessionStorage recovery. | No equivalent recovery or ownership contract in the tested PR head. |
| Preview security | Readiness-based iframe check verifies loaded restrictive CSP and opaque sandbox. | Does not include that corrected maintained preview check. |

Codex 03's independent [exact-head report](https://github.com/krstnkye/codelyuilibrary/blob/b78c1b6/docs/quality/urc02/ASK_CODELY_RETRY_ACCEPTANCE_7d9a55a.md)
accepted PR #11 and rejected PR #12's competing-send and cancel/retry behavior.
Its 32 expanded assertions, 301 unit tests, 211 maintained browser assertions,
12 retry groups, Studio and Codely 2050 checks passed at the PR #11 head. The
report binds evidence to that SHA. These are independent source results, not
automatic acceptance of a later integration SHA.

The backend validator still requires a final user turn, validates role and
content shape, and rejects malformed history before provider dispatch. The
selected repair changes browser request construction, not the server
authorization or validator. Completed answers alone enter later model context;
the selected user's prompt is final on retry. The accepted preview check waits
for the assigned `srcdoc` and verifies the existing opaque sandbox and CSP.

## Local reconciliation verification

In the isolated Windows worktree, `npm ci --ignore-scripts --no-fund --no-audit`
installed the locked 10 packages. `npm run verify -- --browser` exited 0:
lint passed, repository checks found 2,186 components and 57 categories,
301/301 unit tests passed, the maintained browser checks passed, and all
12 chat-retry groups passed. Its loopback session health check used a
disposable synthetic directory and a random port, leaving localhost:8080
untouched. `npm run qa:registry` exited 0 with zero errors and 113 unresolved
motion-review metadata warnings. The broader component audit still reports
937 review warnings. Neither count was suppressed. No hosted provider call
or founder account test was performed in this reconciliation run.

## Remaining limits and cross-workstream boundary

- A manual retry after an ambiguous interruption may dispatch a second hosted
  provider request and incur a second charge. Browser single-flight behavior
  does not establish server-side provider idempotency. Do not automatically
  replay such requests or claim exact-once billing.
- Hosted provider latency, billing and operation were not exercised by the
  synthetic and built-in-registry acceptance. Live provider use needs separate
  authorized testing.
- Transcript recovery is scoped to the same authenticated tab's sessionStorage.
  It is not durable project history or cross-device synchronization. Sign-out
  and account change prevent another account from inheriting the draft.
- The 937 registry review warnings remain open metadata findings. They were
  not suppressed by the repair.
- The separate 30-day beta candidate is `beta/private-preview-30day` at
  `c33604a6ccd0025806b481eef6cc2f1472ff31a0`. It derives from the older
  beta preparation branch and is not part of URC-02. Beta runs in demo-AI mode;
  future source integration requires a new diff review and beta regression.

## Codex 03 candidate handoff

The reconciliation commit adds tracking documentation only. Verify its parent
is `7d9a55a`, compare application files and generated assets with that exact
accepted SHA, and run candidate gates against a clean synthetic checkout.
At minimum, repeat the pinned historical retry control, expanded competing
send and cancel/retry probes, backend validation, `npm run verify -- --browser`,
`npm run qa:registry`, and the preview isolation check. Check the exact
candidate SHA and CI head. A changed application tree requires a fresh
independent application verdict. Do not promote PR #9 or Track B through this
handoff. Main, frozen beta and production remain unchanged.
