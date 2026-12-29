# Lead integration reconciliation — 2026-12-22

Status: HOLD for unified release. This report is based on fetched Git refs, source inspection, published QA evidence and the focused execution below. It changes no application runtime.

Claude Code 02 is now unavailable indefinitely. Its preserved source inventory, transferred work, four-agent ownership and shared-file rules are in [the recovery handoff](CLAUDE02_RECOVERY_AND_OWNERSHIP.md). The original branches remain attribution sources; the current descendant is still awaiting exact-head independent acceptance.

## Repository and branch register

| Workstream | Exact remote head | Relationship to `main` and decision |
|---|---|---|
| Accepted URC-01 `main` | `d9b59e2195649b9cc027289cb2eb7336ae009466` | Current authoritative unified application. Codex 03 accepted its tested scope; post-push Ubuntu, Windows and Chromium CI passed. |
| URC-02 Genome + 2050 rehearsal | `383b1021d38a4c8b1b70f4e53a1ec69be3e7187a` | Descends from current main. Codex 03 explicitly held promotion after finding navigation, styling and downloaded customization defects. Superseded as an implementation base by the descendants below, but retains historical evidence. |
| Track B creative repairs | `fdc441543546bd3b094d34d6aa7edf4c8940df5c` | Descends from URC-02; Studio navigation, Genome CSS and Codely 2050 export corrections. CI passed; exact-head independent acceptance pending. |
| Claude 02 latest integration | `08e79487d76d65ce4f56cdde5600c095fa9f1114` | Descends from creative repairs; integrates additional component and identity work. CI passed; exact-head independent acceptance pending. Draft PR #7. |
| Claude 02 follow-up | `a656a11fac30a2918c6aa59947ee8c3cc9aae4ed` | Descends from latest integration; accessibility, Creator Agent Pack and five contrast/layout fixes. CI passed. This report's isolated source baseline; exact-head independent acceptance pending. Draft PR #8. |
| Track B product expansion | `9cde61494c3c466dbb8ec2b52b38677575c878be` | Separate branch from main; does not precede the latest integration branch. Review its distinct runtime-loader/Studio/JSX work separately; do not merge wholesale over the creative descendant. Draft PR #5. |
| File recovery foundation | `2f4df72854858b0dbd02a9be4e6fc245d6016a8f` | Descends from main. Codex 03 accepted quiescent synthetic file-store backup/restore only. Founder, Windows ACL, concurrent writes and PostgreSQL remain unaccepted. |
| PostgreSQL application branch | `ffd0fbcd5df634cec871e01f761316cc4cd81bf3` | Forks from older `26168025c28d502016a3475324048921d1786c50`; independent PostgreSQL repository/HTTP evidence exists for earlier checkpoints. Current main lacks these migrations/adapters. Requires semantic rebase, full current-app acceptance and approved migration before activation. |
| Export compatibility proposal | `242a787e5ef4a374e9c54532dbfa398e44978c8b` | Descends from main. 251/251 verify, maintained browser and direct-file component test passed locally; independent review pending. |
| Audio | `61dc65111d76bb1da8dfb76980aaa862c3b10af2` | Excluded pending separate founder approval and listening acceptance. |

All listed current creative and recovery branches except PostgreSQL share `d9b59e2` as their merge base with main. The current checkout and this isolated worktree were clean at inspection. Open draft PRs were #4 (QA), #5 (product expansion), #6 (creative repairs), #7 (latest integration) and #8 (follow-up); the public API showed no submitted PR review decisions on #6–#8. GitHub Actions success is not independent product acceptance.

## Integration dependency order

1. Keep URC-01 as the runtime baseline. Preserve its 2,186 IDs, 57 categories, 809 canonical IDs, authentication and inactive beta safeguards.
2. Ask Codex 03 to retest the exact `a656a11` descendant against the defects in `docs/quality/urc02/ACCEPTANCE.md`: client Studio navigation, Genome hero/fluid typography, rendered downloaded Codely 2050 names, dialog handoff, affected component responsiveness/contrast and generated registry integrity. The component subset remains distinct from certification of all 2,186.
3. If accepted, compare the `a656a11` branch with #5 for the distinct runtime-loader, navigation and JSX changes. Import individual accepted commits into a fresh isolated candidate with generated artifacts rebuilt from recipe sources. Do not combine overlapping patch sets wholesale.
4. Review the recovery foundation independently as a separate infrastructure change. Keep founder recovery and PostgreSQL outside the accepted scope until those environments are tested.
5. Reconcile the PostgreSQL branch only after a current-main composition plan, synthetic migration rehearsal, rollback proof and two-instance application acceptance. Never point current founder mode at it as an implicit fallback.
6. Review export compatibility independently. Its documentation and runtime declarations are additive, but framework-native builds and advanced Codely 2050 direct-file behavior need their own evidence.

## Backend and security readiness on current main

| Boundary | Observed implementation | Open gate / risk |
|---|---|---|
| Founder identity | `server/auth.js` uses scrypt password hashes; `server/data-environment.js` validates a founder marker and account fingerprint. `tools/start-founder.ps1` explicitly selects external founder data. | The founder's real sign-in and private data cannot be inferred from synthetic CI. Local device startup remains a separate operational check. |
| Sessions/sign-out | `server/auth.js` hashes random session tokens, rotates on sign-in, checks idle/max age and revokes on logout or credential change. `platform/account.js` and `platform/shell.js` coordinate durable pending sign-out concealment. | Sessions are process-memory on current main, so independent server instances do not share them. Recheck cross-tab and restart behavior on any new integrated candidate. |
| API boundary | `serve.js` serves only a narrow `PUBLIC` set signed out; write routes use same-origin/CSRF checks. Admin endpoints check session role; auth throttles failed sign-ins. | Review every new route's authorization and beta guard before integration. Existing rate limiting is local to a process; shared durable throttling is on experimental PostgreSQL branch. |
| Projects | Current main has owner-scoped JSON project store, optimistic revisions and account sync routes; local Creator drafts also use browser storage. | JSON data is device-specific. It does not satisfy one shared database or cross-device sessions. Migration and conflict handling need live acceptance. |
| PostgreSQL | Migrations `001`–`003`, repository adapters and composition exist on the isolated `ffd0fbc` branch, absent from main. | Schema upgrade, TLS, outage/restore and current application route parity remain release gates; no live data migration authorized. |
| AI | Provider-neutral adapters for Gemini, Anthropic and OpenAI-compatible endpoints live server-side. Agent tools are schema-validated and read-only. Studio/chat share in-process usage reservations. | No paid provider call was made. Counters are not durable on current main; verify tool authorization, cancellation and result replay during future database integration. |
| Preview | `core/sandbox.js` mounts opaque-origin iframes with `allow-scripts` only and preview CSP. | Run browser security regression after any creative preview/export changes. Downloads need separate origin/runtime checks. |
| Secrets, errors, audit | Credentials are read server-side from environment; server responses include security headers; auth has operational logging. | Audit logs are not a durable centralized security record. Do not expose private project or credential material in diagnostics. |

## Product interoperability status

| Product area | Current-main status / evidence | Creative candidate impact |
|---|---|
| UI, Remix, Playground, Component Factory | Implemented and covered by URC-01 suites | Preserve IDs, source/export parity and sandbox. |
| AI, Prompts | Partially functional: deterministic local/registry work; hosted AI depends on configured provider and process-local quotas | No live provider acceptance in this cycle. |
| Studio | Gradient/Background and saved designs implemented; URC-02 added one Studio creative entry | Earlier client-navigation defect; descendant repair needs independent acceptance. |
| Codely 2050 | Main has approved records/concepts; three live demos are on the creative branch | Latest branch passed dedicated browser suite locally, but exact-head independent acceptance pending. |
| Design Genome/Atlas | Experimental on creative branch | Persistence and schema tested; rendered hero/fluid type repair requires independent acceptance. |
| Builder, Funnels, OS, Vibe | Bounded Creator/portable prompt/project engines exist; these labels are not independent complete hosted products | Check workflow contracts before adding navigation or completion claims. |
| Agent Packs/component compiler | Standalone HTML compiler and bounded Agent Pack implemented; Creator review/download appears on follow-up branch | Full-stack, unsupported adapters, hosted form/payment/AI behavior remain outside package. |

## Executed validation on `a656a11`

- `node --test tests/design-genome.test.js tests/c2050-demos.test.js tests/c2050-identity.test.js`: **44/44 passed**, zero skips or failures.
- `node tests/e2e-c2050.js` with existing local Playwright dependency: all dedicated assertions passed, including all three rendered downloaded names, Playground dialog closure, reload persistence, sandbox and page-error check.
- Branch GitHub Actions run `51748819169`: completed successfully. This is separate from independent QA.
- `node tools/c2050-demo-check.js` was initially blocked in the fresh worktree by its absent local `node_modules`; the dedicated browser run used the existing dependency path. The full combined regression was not run in this reconciliation batch.

Codex 03's earlier report recorded 288/288 maintained automated checks, 208/208 browser checks and 28/28 dedicated 2050 checks on `383b102`; those passing counts did not prevent the independently observed defects and do not transfer to the later head automatically.

## Migration, release and rollback

The dominant data risk is selecting a device-local JSON directory or migrating a founder store with unconfirmed identity. Snapshot the authorized source privately, validate counts/IDs and checksum, dry-run against isolated PostgreSQL, verify ownership and revisions, then obtain separate founder approval before any real migration. Keep the original read-only through acceptance and prepare application/source rollback independently of data rollback. No migration was executed here.

For source rollback, preserve the current accepted `d9b59e2` main commit. Integrate future work through reviewed PRs and normal Git history. If a candidate regresses, revert its integration commits on a new reviewed branch, run the same gates and preserve founder data separately. Do not force-push or reset main.

## Founder decisions and next action

Founder's approval is needed for any beta activation, real founder-data migration, paid AI testing, audio integration and production release. No new decision is needed to request independent QA on the creative branch. The immediate executable next step is Codex 03 exact-head acceptance of `a656a11`; after that, build and test a fresh isolated unified candidate with only accepted changes. Release recommendation: **HOLD**.
