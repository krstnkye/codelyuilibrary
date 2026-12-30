# Codely shared progress

## Frontend release checks

The isolated [motion and privacy follow-up](docs/quality/FRONTEND_SCOPE_FOLLOWUP.md#motion-and-privacy-follow-up)
from `1cbc8eb` covers the delivery radius, visible planning text with
collapsed whitespace and Edge verification. Independent QA remains open.

The [export matrix and founder walkthrough](docs/quality/FRONTEND_RELEASE_READINESS.md)
and [motion review](docs/quality/FRONTEND_MOTION_REVIEW.md) accompany
the isolated Remix repair from `adf30a8`. The 30-day beta backport
is separate. [Scope follow-up](docs/quality/FRONTEND_SCOPE_FOLLOWUP.md)
records the approved scope, engineering evidence and open acceptance gates.

## URC-02 reconciliation decision (2026-12-29)

Codex 01 selected the independently accepted PR #11 application source
`7d9a55a9a02171b610c9ff0ed0038c5a6176b60a`. Codex 03's exact-head
acceptance is published at `b78c1b6`; its expanded probe rejected PR #12 at
`a094308`. The isolated `codex/urc02-reconciled-retry` branch records the
decision without altering the accepted application code or merging Track B.
See `docs/quality/urc02/URC02_RETRY_RECONCILIATION.md`. Production HOLD.

## URC-02 historical retry

Codex 02 repaired the [rejected PR #9 retry contract](docs/quality/APPLICATION_HEALTH.md)
on `codex/urc02-chat-retry` from `6205fcf34413ac85b8f64fb91ae3a92aeb0b4d7a`.
The browser gate now exercises the original user turn, account-scoped
tab recovery, request exclusion, cancellation and stale-result protection.
The legacy preview check waits for the actual sandbox document. Codex 01
published the retry policy. Historical failures now append an explicit
attempt. Codex 03 owns independent acceptance. Review the overlapping
PR #12 change before integration. PR #10 retains the product backlog.
Beta remains inactive and production stays on hold.
## Application health

See the [application health report](docs/quality/APPLICATION_HEALTH.md)
for the PR #8 baseline, route sweep, search measurements, chat fixes
and acceptance checklist. Codex 02 owns the isolated health branch.
Independent acceptance remains pending.

## Category sample follow-up

At `83ebebf` the automated 57-category sample passed 52 of 57. The same
checks at 320, 390, 1024 and 1440px passed all five targeted retests after
adjusting the modal trigger and footer contrast, countdown sizing, blob
geometry and narrow invoice table. The invoice adjustment is screen-only.
The Factory regenerated five changed recipes. Reproduce with
`node tools/quality/engine.js --sample 57 --checks id-unique,preview-render,nonzero-size,no-h-overflow,js-runtime,accessible-names,contrast,clipboard,zip-parity --viewports 320,390,1024,1440 --workers 2 --out <new-directory>`.
This is engineering evidence for the sampled workflows. Codex 03 should
repeat the five checks on the published SHA and review print output.

## Creator Agent Pack review

On `codex/claude02-followup` after `c899c9d`, the Creator export dialog
can prepare and inspect an Agent Pack before downloading. All five kits
compiled locally. A synthetic mobile browser downloaded the 31-file SaaS
package at 390px and rendered the extracted site over HTTP. The server
test covers authentication, CSRF, rejected extra fields, archive integrity
and unchanged project count. The developer preview at port 8080 remains on
the founder's separately launched PR #7 revision. Independent review pending.

## Follow-up on PR #7

The Windows founder preview uses `08e7948` on loopback port 8080. The verified
external store was backed up before startup. Both sign-in routes returned 200
and protected recipes returned 401 while signed out. Passwords remain untested.
The recovery tool passed four synthetic tests at `2f4df72`.

On `codex/claude02-followup`, Escape dismisses Definition Tooltip and the
date picker uses a named group with a single keyboard tab stop. The six
focused browser checks and the 12-component automated pilot passed. The
three live 2050 downloads rendered the selected names. Reproduce with
`node tests/e2e-recipe-accessibility.js` and `node tests/e2e-c2050.js`.
Codex 03 owns independent review of the new tooltip JavaScript, date semantics
and exports. The automated pilot does not establish screen-reader acceptance.

## Claude 02 integration for independent review

The combined branch `codex/claude02-latest-integration` uses accepted main
`d9b59e2` and the creative repair checkpoint `fdc4415`. It incorporates
the reconciled Genome and 2050 implementation, the identity controls from
`17c5579`, and the seven pilot repairs from `c07daca`. Where the two
Claude branches overlap, the pilot branch supplies the tooltip and share row.
The Factory regenerated the registry, 57 chunks and Knowledge index from
the combined recipes. All 2,186 IDs and category assignments match main.
The prior evidence remains tied to its original revision.

Local checks passed 294 units, Studio and 2050 browser tests. Codex 03 should
repeat the 12-component pilot and the URC-02 creative probes, including
all three rendered downloads, Brand Kit apply and undo, keyboard behavior
and the outstanding date-picker and tooltip findings. This candidate
supersedes draft #6 for review. Draft #5 contains separate loader and
converter work. Beta remains inactive and production remains on hold.

## Creative repairs on codex/track-b-creative-repairs

Base `383b102` with URC-01 `d9b59e2` as release ancestor. The shared
Studio handoff fix from `9cde614` is included. The single Studio entry
now stays active on creative routes. Creator uses the project hero gradient
unless the block overrides it. Fluid body type scales from 90% of the base
size to the full size over the configured viewport range. The 2050 kit
applies the saved name when the DOM is ready. Playground closes the export
dialog on transfer and ignores a late result after dismissal.

Local Windows checks passed `npm run verify -- --browser` with 289 units,
`npm run e2e:studio` and `node tests/e2e-c2050.js`. The latter renders
the downloaded Echo HTML over intercepted loopback HTTP. Codex 03 should
repeat the three standalone downloads, inspect the actual rendered names,
test keyboard navigation, and verify the project overrides and export CSS.
The [independent rehearsal findings](https://github.com/krstnkye/codelyuilibrary/blob/d398155a837b07712f23459102a9b05a9aa62f2a/docs/quality/urc02/ACCEPTANCE.md)
remain the reference. This branch needs independent acceptance.

This is the live multi-agent checkpoint. Historical expansion results remain in `docs/SESSION_PROGRESS.md`; AI detail remains in `docs/AI_AGENT_PLAN.md`; platform-core detail remains in `docs/PLATFORM_CORE_CHECKPOINT.md`.

Updated: 2026-12-20

## 2026-12-21 — Genome v2 + Codely 2050 rehearsal

- Combined the two published feature lines from their exact shared base without replaying common commits. Final Genome integration was applied first, followed by only the three Codely 2050 post-divergence commits.
- Retained the safer existing founder-path portability test when the older Codely 2050 patch became empty after semantic conflict resolution.
- Focused validation passed 40/40; all three Codely 2050 demos passed 100/100 browser checks; the full serial suite passed 288/288; the maintained application browser suite and dedicated Codely 2050 browser suite passed. Lint and repository/Knowledge validation passed with the 2,186-ID / 57-category inventory unchanged.
- This remains an isolated rehearsal pending full regression and independent acceptance. Audio, component remediation, beta, founder data and production are unchanged.

## Development workflow

- Shared protocol and synchronization tooling on `codex/codely-development-protocol` from `5761fca`. Local Linux evidence: 124 unit tests, 136 maintained browser assertions, lint, repository checks, loopback health and disposable sign-in on port 8080. Dirty and divergent worktree safeguards and occupied-port preservation passed. GitHub CI and merged-main status are tracked in the pull request. The Git state below records historical checkpoints. See [AGENT_PROTOCOL.md](docs/AGENT_PROTOCOL.md).

## Git state

- `origin/main`: `57a9887` — current combined Agent 01 and Agent 02 integration baseline.
- Agent 02 consolidated frontend worktree: `codex/agent02-consolidated-frontend` / `7df56f5`, based exactly on `57a9887` and not merged to main.
- Agent 01 contract checkpoint: `origin/codex/agent01-ai-stabilization` / `d7561a8`; Agent 03 QA reconciliation: `origin/codex/agent03-reconciliation` / `b3d2780`.
- The combined implementation tree passed lint, 118 automated tests, repository integrity checks and the complete authenticated browser suite before the final documentation-only recovery merge.
- `origin/codex/codely-client-foundations`: `12b1692` — validated Milestone 5 client workspace foundation; documentation follows in the next checkpoint commit.
- `origin/codex/codely-platform-core`: `ee21b71` — runtime/Factory reconciliation checkpoint.
- Agent 02's recoverable worktree remains available at `codex/agent02-frontend-checkpoint`; its validated commits are integrated without deleting the source branch.

## Validated batches

| Batch | Branch / commit | Result | Validation |
|---|---|---|---|
| Creative intelligence roadmap and Design Genome engine (experimental) | `claude/claude02-innovation-roadmap` on `b5ad3e8` | Prioritized innovation roadmap appended to the canonical expansion roadmap (detail in `docs/product-experience/INNOVATION_ROADMAP.md`); new isolated `core/design-genome.js` extends the existing Brand Kit / designSystem shape. No view, entry point, server or beta file changed | `npm run verify`: lint, repository checks, 140/140 unit tests (9 new), isolated HTTP smoke. No browser test (no UI). Independent acceptance pending |
| Creative intelligence roadmap revision 2 and Design Genome v1.1 (experimental) | `claude/claude02-innovation-roadmap-v2` on URC-01 candidate `d9b59e2` | Roadmap re-baselined on the candidate (Studio now integrated; new risks: three identity shapes, ten Studio sidebar links); genome bridges Design Atlas tokens and Motion Director profiles. No view, entry point, navigation, server or beta file changed | `npm run verify`: lint, repository checks, 265/265 unit tests (15 genome), dev-server smoke. Run from a non-temporary path (the founder-path test refuses `/tmp`). No browser test (no UI). Independent acceptance pending |
| Design Genome integration and unified Studio experience | `claude/claude02-innovation-roadmap-v2` on URC-01 candidate `d9b59e2` | D2/D3 DECIDED. Genome v2: inheritance API, surfaces, responsive, v1 auto-upgrade. Loaded in index.html. project.js/store.js preserve layers+inherits. Creator uses motion/type. Atlas: Brand Kit CRUD, motion (Director profiles), type scale, genome export. N1: 34→25 sidebar links, single Studio entry, unified redirects. /tmp test fixed. 283 tests. **Shared files need Codex 02 review**: project.js, store.js, creator.js, app.js, studio-atlas.js, studio-unified.js | `npm run verify`: 283/283 tests, dev-server smoke. Independent acceptance pending |
| Controlled private-beta recovery | `codex/beta-infrastructure-recovery` / `fffb21b` | Recovered invitation-only registration, tester lifecycle, invitation/access expiration, role-protected administration, external feedback link and safe activation/deactivation against the current authentication architecture. Beta remains inactive by default and refuses founder data, live providers, payment/database credentials and open signup. | 131/131 automated tests; 7/7 focused beta checks; lint 262/809; repository/server/Knowledge checks; complete maintained browser suite; isolated beta-disabled localhost health on port 8080 |
| Controlled private-beta integration | `main` / `8707055` | Fast-forwarded the validated inactive infrastructure and handoff into the authoritative branch without deploying or activating beta mode | Local branch, local main and remote main hashes matched after fetch; `npm run doctor` reported a clean, current checkout and current dependencies |
| Admin member management and responsive account controls | `main` through `e677e7b` | Paid member creation, duration, renewals, expiry, searchable paged accounts | Included in full browser suite |
| Canonical project foundation | `codex/codely-platform-core` / `0d41025` | Schema v1, tenant-isolated persistence, CSRF, optimistic revisions, history, restore and archive | Lint; 70 unit/server tests; repository check; full browser suite |
| Project integration documentation | `codex/codely-platform-core` / `e1c25ea` | API and Agent 02 integration sequence | Diff checked; references tested implementation |
| Multi-agent coordination baseline | `codex/codely-platform-core` / `ab36038` | Feature matrix, ownership, contract index, progress and handoff records | Git state inspected; documentation links and whitespace checked |
| Canonical creative kits | `feature/codely-creative-experience` / `8fb8817` | Three distinct website kits, two connected funnel kits, immutable section operations, deterministic sandbox renderer and bounded exports | 7 creator-domain tests; full unit suite |
| Unified creative workspace | `feature/codely-creative-experience` / `81b3070` | Guided creation, page/section management, content/design/gradient/motion editing, responsive preview, undo, local save/reopen, revision restore and honest export UI | Full browser suite; dark/midnight/light; 360px; opaque-origin sandbox |
| Creative workflow evidence and rendering hardening | `feature/codely-creative-experience` / `43e1393` plus final polish | Website and funnel journeys, real ZIP export, safe imported design tokens, refined preview hierarchy and responsive evidence | Lint; 78 tests; repository check; full browser suite |
| Universal platform engine slice | `codex/codely-platform-core` / `1c96a36` | Project migration/state, Smart Blocks, compatibility, HTML/Blueprint compiler, funnels/forms and independent export proof | Lint 170/809; 76 tests; repository check; complete browser suite |
| Universal engine integration contracts | `codex/codely-platform-core` / `72dfd82` | Stable project, Smart Block, compatibility, state, compiler, funnel/form and duplication contracts | Documentation references and whitespace checked against the validated implementation |
| Agent 01 + Agent 02 combined tree | `feature/codely-creative-experience` merge checkpoint | Canonical fonts, creative kits/editor, platform engines, approved resources and compiler coexist without parallel contracts | Lint 179/809; 86 tests; repository check; complete browser suite |
| Creator readiness and founder story | `feature/codely-creative-experience` after Agent 01 tip `5522ed0` | Unsaved project recovery with discard, honest compiler dependency messaging, connected creative-tool label, and approved Kristine Danan / Socials by Tine About content | Lint 181/809; 89 tests; repository check; full browser suite |
| Admin access-period dropdown hotfix | `codex/codely-platform-core` / `63e93f2` | Native duration controls inside scrolling admin tables prevent clipped option panels from overlapping adjacent rows and headers | Lint; 81 tests; repository check; full browser suite including three themes and 360px |
| Product-readiness Quality Engine | `codex/codely-platform-core` / `7fdd408` | Pre-export reports distinguish measured failures from heuristics and catch missing files, broken links, heading/label defects, contrast, motion and overflow risks; official website/funnel examples now pass | Lint 177/809; 82 tests; repository check; complete browser suite; independent multipage export serving |
| Runtime catalog and Factory reconciliation | `codex/codely-platform-core` / `faac935` | Generated component registry, inventory, metadata index and 57 chunks now cover all 809 recipe records; checks reject source/generated drift; a synthetic 2,000-record build/search budget is enforced | Lint 198/809; 83 tests; repository and server checks; complete browser suite |
| Vibe prompt workflow optimization | `feature/codely-creative-experience` after Agent 01 tip `ee21b71` | Real saved-project and component context, concise/comprehensive portable briefs, focused-change and continuation prompts, Markdown export and component handoff link | 94 unit/server tests; repository check; complete browser suite including downloaded-file inspection; Impeccable detector clean |
| About Codely verification | `feature/codely-creative-experience` after frontend checkpoint `4e37f85` | Approved founder identity and role, fellow-creator story, AI-era positioning, original plus vibe-coding audiences, working ecosystem links and explicit future limitations | 94 unit/server tests; repository check; all About links resolved; dark/midnight/light and 360px browser checks; no console errors |
| Milestone 5 dependency review | documentation-only handoff checkpoint | Confirmed existing project/revision/export foundations and recorded missing client, brief, Brand Vault, preview grant, feedback, approval and handoff contracts without simulating them | Git/worktree reconciliation; contract/code inspection; existing combined validation retained |
| Milestone 5 client workspace foundation | `codex/codely-client-foundations` / `12b1692` | Owner workspace, reusable Brand Vault/briefs, canonical project application, exact-revision previews, feedback, approvals, audit records, revocation and truthful professional handoff ZIP | Lint 209/809; 96 tests; repository/Knowledge checks; complete browser suite; two-tenant workflow, token, rate-limit and revision tests |
| Agent 01 AI and resource stabilization | `codex/agent01-ai-stabilization` / `9b97fba` through `f988e5e` | Shared hosted-AI budgets, bounded mode-authorized tools, runtime/Knowledge drift gates, approved-source grounding, safe paths/property types and variant provenance | Lint 210/809; 103 tests at Checkpoint D; repository checks |
| Agent 01 project persistence stabilization | `codex/agent01-ai-stabilization` / `7a94ad9` | Fail-closed persisted stores, atomic cache publication, no ghost projects/revisions, explicit account sync transport and stale-account-result rejection | Lint 212/809; 113/113 tests; repository checks |
| Agent 01 export/browser regression | current stabilization branch | Standalone compiler emits a data favicon, authenticated server aliases `/favicon.ico`, and browser errors include their URL | Focused tests pass; full browser suite passes with installed Chrome |
| Agent 01 intelligent handoff infrastructure | `codex/agent01-ai-stabilization` / `7278370` | AI-3 additive response/progress contract, bounded Project Context Composer and compiler-backed complete Agent Pack with explicit assets and truthful frontend-only limitations | Focused AI/context/pack/compiler tests pass; actual ZIP entries and SHA-256 file hashes inspected |
| Professional contract reuse | `codex/agent01-ai-stabilization` / `385a8e4` | Agent Pack output passes into the existing revision-bound professional handoff; no parallel client, brand, brief, preview or approval schema added | 118/118 tests; lint 220/809; repository checks; complete browser suite; exact-revision handoff test inspects nested archive contents |
| Agent 01 coordination closeout | `codex/agent01-ai-stabilization` / `0b499ee` | Cross-agent dependencies and continuation state recorded without changing application behavior | Documentation diff inspected during authorized integration |
| Agent 02 recoverable frontend checkpoint | `codex/agent02-frontend-checkpoint` from `9657a14` | Sanitized transfer contract, explicit frontend truth states and permanent continuation record | 96 unit/server tests; repository check; complete browser suite with no console errors |
| Agent 02 frontend truth and founder checkpoint | `codex/agent02-frontend-checkpoint` / `f0f7a35` through `8259991` | Corrected Creator tool guidance and recipe claims; added the approved role, Founder’s Letter, factual timeline and honest feedback status | TDD browser assertions plus complete browser suite |
| Authorized Agent 01 + Agent 02 integration | `main` / `e92820f` | Combined systems and frontend checkpoints; reconciled coordination records without application-code conflict | Lint 225/809; 118/118 tests; repository check; complete authenticated browser suite |
| Agent 01 GitHub integration | `main` / `e561208` | PR #1 integrates the complete stabilization and intelligent handoff batch; branch and main trees are content-identical | Git graph and zero-diff comparison verified after fetch |
| Agent 01 recovery freeze | `codex/agent01-ai-stabilization` / `cc0f0f7` through `f8fe529` | Records main integration, complete verification evidence and exact continuation point; application code unchanged | Documentation diff inspected during authorized integration |
| Agent 01 combined backend readiness | `codex/agent01-ai-stabilization` from combined `57a9887` | Inspected Agent 03's 30-entry reconciliation, verified no backend production replacement is required, and published exact frontend/API contracts without changing validated services | Fresh lint 225/809, 118/118 tests, repository check 809/57/949/42, and complete browser suite with no console errors on the combined baseline |
| Agent 03 acceptance follow-up | Agent 01 branch after `d7561a8` | Corrected late AI cancellation and post-write account-change reporting; classified all ten reported requirements against the newer backend without claiming the unavailable `70e497f` package was inspected | Lint 226/809, 120/120 tests, repository check 809/57/949/42, and complete authenticated browser suite with no console errors |
| Agent 01 final backend checkpoint | `codex/agent01-ai-stabilization` after `f7c0a3a` | Regression review found no further high-priority defect; added executable validation evidence and exact Agent 03 consolidation instructions | Final focused backend suite 56/56; existing 120/120, lint, repository and browser evidence retained |
| Agent 02 explicit account-copy integration | `codex/agent02-consolidated-frontend` / `7df56f5` | Creator opt-in create/save, optimistic revision conflict, additive local-backup reload and duplicate-to-new-private-project against the verified transport | 118/118 tests; complete authenticated browser suite; two signed-in contexts; three themes; 360px; no unexpected console errors |
| Agent 03 Batch 2 reconciliation | `origin/codex/agent03-reconciliation` / `b3d2780` | Thirty-entry semantic review, coordination correction and focused two-account server acceptance; no production runtime changed | Agent 03 reports lint, check, 119/119 tests and complete browser suite |
| Master recovery Agent 01 + Agent 02 | `codex/codely-master-recovery` / `b588571` | Integrated verified backend and explicit Creator account-copy UX; reconciled shared records manually | 120/120 tests after merge |
| Selective Agent 03 QA integration | `codex/codely-master-recovery` / `629a4d9` | Added current-contract two-account acceptance and preserved verified Batch 2 evidence without merging the older branch | Server suite 8/8; combined suite 121/121 |
| Master candidate validation | `codex/codely-master-recovery` | Validated resource integrity, backend safeguards, Creator sync, compiler, Quality Engine, Agent Pack and browser workflows | Lint 236/809; check 809/57/949/42; focused 65/65; complete browser suite; no console errors |
| Recovered Agent 03 independent QA | `codex/codely-master-recovery` after `f0bbba0` | Integrated the four recovered executable QA files plus eight immutable historical reports without changing production or Agent 02 frontend code | Recovered contracts/HTTP suite 29/29; all 12 archive file hashes match `RECOVERY_MANIFEST.json`; historical browser harness ran 1/11 because its selectors and expected UI contracts predate the integrated Agent 02 frontend |
| Final Agent 02 browser acceptance integration | `codex/codely-master-recovery` after `fbc6032` | Explicit approved-resource selection, animated preview, customization/export parity, variant attribution, Creator compiler/Quality export review, account-state UX and dark-theme contrast | 123/123 automated; 29/29 contracts/HTTP; 19/19 adapted Agent 03 browser; maintained browser suite; lint/check with zero errors |

## Current blockers and decisions

- Agent 03's original Git commit `6770902c` is not available from the remote, but its recovered four-file QA suite and eight historical reports are integrated from the founder-supplied archive. The independent contracts/HTTP gate passes 29/29, and Agent 02's compatible adaptation of its browser requirements passes 19/19.
- Milestone 5 client/agency product UI remains unimplemented, but authorization, persistence and handoff contracts are available in `docs/CLIENT_WORKSPACE_CONTRACTS.md`.
- Generated runtime data is synchronized at 809 recipe records and 57 chunks, but `index.html` still loads recipes eagerly. Do not claim incremental startup.
- Live-model AI evaluation still needs a configured provider key; demo results remain labelled. AI allowance counters reset on process restart and are not production billing infrastructure.
- The canonical project compiler intentionally supports complete-project standalone HTML/Blueprint only. Component converters do not prove WordPress, GoHighLevel, Systeme.io or framework project compatibility.
- Hosted form submission and leads remain unavailable pending an approved privacy/retention contract and production persistence.

## Next coordinated batch

1. Agent 03 integrates Agent 02's current branch/package and retains its additional server acceptance test; never replace this combined tree wholesale.
2. Connect approved Smart Blocks, Quality findings and canonical compiler exports to Creator; then expose Agent Pack review only for eligible standalone projects.
3. Integrate the complete AI-3 presentation contract in Studio with real progress, usage, provenance, validation and recoverable failure states.
4. Build the private client workspace and Brand Vault UI against `docs/CLIENT_WORKSPACE_CONTRACTS.md`, including revoked-link and two-account browser journeys.

## URC-01 independent acceptance

- Codex 03 maintains [the URC-01 QA handoff](docs/quality/urc01/README.md). Focused tests are calibrated against the earlier provisional candidate, with independent acceptance blocked on Codex 02's exact integrated SHA. Controlled beta remains NOT READY. Production remains HOLD.

## 2026-12-20 founder homepage and product-experience checkpoint

The founder homepage retains its original two-column first fold while removing excess hero spacing; member and administrator login open `#home` with the sidebar closed, and the explicit administrator console remains available. Product pricing/tier claims, Free badges, and unverified export licensing claims are removed. Customized multi-file clipboard export is covered by maintained browser tests. The signed-out full-app homepage remains blocked on the current members-only server boundary and is routed to Codex 01 for a secure public-shell decision. Production remains HOLD.

## Independent recovery and inventory follow-up

- Recovery, inventory and acceptance evidence is recorded in [the Codex 03 QA handoff](docs/quality/recovery-inventory/README.md). It covers published Claude 01 history, main and provisional inventory, controlled browser performance, and the open workflow and release gates. Controlled beta is NOT READY. Production remains HOLD.

## 2026-12-21 Claude 02 component pilot remediation

- Branch `claude/claude02-component-quality-remediation` on `d9b59e2` fixes the seven URC-01 certification pilot flags at recipe level (Definition Tooltip overflow, Social Share contrast and names, date-picker keyboard focus, Dot Grid empty preview, three 320/360px overflows). IDs and export shapes unchanged. Engine 11/12 pass; the remaining flag is the inactive-date contrast heuristic. Record and Codex 02/03 follow-ups: [component remediation](docs/quality/urc01/component-remediation/README.md). Awaiting Codex 03 independent acceptance.
