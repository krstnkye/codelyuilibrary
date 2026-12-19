# Codely founder requirement closure audit

Audit date: 2026-12-18. Founder master examined: `296e24bcec66c8cd5afaffc54622d158524a9c1e`. Creative/session candidate examined: `f42384222eb8a431d0ad1638ffd524f123278492` plus isolated durable-signout cherry-pick `45b1230`.

This is a closure audit, not a release declaration. A report from another agent is evidence to reproduce, not founder acceptance.

## Classification scale

1. Not implemented or no recoverable evidence connecting the requirement to an implementation.
2. Partially implemented.
3. Implemented but untested.
4. Tested on an isolated branch.
5. Integrated into the founder master.
6. Independently verified in the founder master.
7. Founder accepted.

## Evidence boundary and totals

- Required original IDs enumerated: **50** (`F01`–`F50`, including requested `F48` and later documented `F49`/`F50`).
- Original complaint definitions recoverable from accessible source/handoffs: **4** (`F30`, `F31`, `F49`, `F50`).
- Original complaint definitions not present in the repository, Git history, named Claude handoff, or authorized OneDrive search: **46**. These entries are conservatively level 1 and are not silently omitted.
- Later maintained directives audited: **20** (`FDR-001`–`FDR-018`, subscription policy, durable pending sign-out).
- Founder-accepted items supported by an explicit acceptance record: **0**. Automated or independent QA is not substituted for founder acceptance.

The missing original handwritten/screenshot register is a P0 audit blocker. Its source images or transcription must be supplied and hash-recorded before F01–F48 closure can be complete.

## Original F01–F50 register

All rows include the required fields. “Unavailable” means the complaint text cannot be truthfully reconstructed from accessible evidence.

| ID | Original complaint / exact expected behavior | Responsible agent | Source files / implementation commit / integration | Functional evidence | Remaining defects | Level | Founder acceptance |
|---|---|---|---|---|---|---:|---|
| F01 | Original complaint unavailable; expected behavior cannot be established without the handwritten/screenshot register. | Unassigned pending evidence | None traceable | None | Source requirement missing | 1 | Not recorded |
| F02 | Same evidence gap as F01. | Unassigned pending evidence | None traceable | None | Source requirement missing | 1 | Not recorded |
| F03 | Same evidence gap as F01. | Unassigned pending evidence | None traceable | None | Source requirement missing | 1 | Not recorded |
| F04 | Same evidence gap as F01. | Unassigned pending evidence | None traceable | None | Source requirement missing | 1 | Not recorded |
| F05 | Same evidence gap as F01. | Unassigned pending evidence | None traceable | None | Source requirement missing | 1 | Not recorded |
| F06 | Same evidence gap as F01. | Unassigned pending evidence | None traceable | None | Source requirement missing | 1 | Not recorded |
| F07 | Same evidence gap as F01. | Unassigned pending evidence | None traceable | None | Source requirement missing | 1 | Not recorded |
| F08 | Same evidence gap as F01. | Unassigned pending evidence | None traceable | None | Source requirement missing | 1 | Not recorded |
| F09 | Same evidence gap as F01. | Unassigned pending evidence | None traceable | None | Source requirement missing | 1 | Not recorded |
| F10 | Same evidence gap as F01. | Unassigned pending evidence | None traceable | None | Source requirement missing | 1 | Not recorded |
| F11 | Same evidence gap as F01. | Unassigned pending evidence | None traceable | None | Source requirement missing | 1 | Not recorded |
| F12 | Same evidence gap as F01. | Unassigned pending evidence | None traceable | None | Source requirement missing | 1 | Not recorded |
| F13 | Same evidence gap as F01. | Unassigned pending evidence | None traceable | None | Source requirement missing | 1 | Not recorded |
| F14 | Same evidence gap as F01. | Unassigned pending evidence | None traceable | None | Source requirement missing | 1 | Not recorded |
| F15 | Same evidence gap as F01. | Unassigned pending evidence | None traceable | None | Source requirement missing | 1 | Not recorded |
| F16 | Same evidence gap as F01. | Unassigned pending evidence | None traceable | None | Source requirement missing | 1 | Not recorded |
| F17 | Same evidence gap as F01. | Unassigned pending evidence | None traceable | None | Source requirement missing | 1 | Not recorded |
| F18 | Same evidence gap as F01. | Unassigned pending evidence | None traceable | None | Source requirement missing | 1 | Not recorded |
| F19 | Same evidence gap as F01. | Unassigned pending evidence | None traceable | None | Source requirement missing | 1 | Not recorded |
| F20 | Same evidence gap as F01. | Unassigned pending evidence | None traceable | None | Source requirement missing | 1 | Not recorded |
| F21 | Same evidence gap as F01. | Unassigned pending evidence | None traceable | None | Source requirement missing | 1 | Not recorded |
| F22 | Same evidence gap as F01. | Unassigned pending evidence | None traceable | None | Source requirement missing | 1 | Not recorded |
| F23 | Same evidence gap as F01. | Unassigned pending evidence | None traceable | None | Source requirement missing | 1 | Not recorded |
| F24 | Same evidence gap as F01. | Unassigned pending evidence | None traceable | None | Source requirement missing | 1 | Not recorded |
| F25 | Same evidence gap as F01. | Unassigned pending evidence | None traceable | None | Source requirement missing | 1 | Not recorded |
| F26 | Same evidence gap as F01. | Unassigned pending evidence | None traceable | None | Source requirement missing | 1 | Not recorded |
| F27 | Same evidence gap as F01. | Unassigned pending evidence | None traceable | None | Source requirement missing | 1 | Not recorded |
| F28 | Same evidence gap as F01. | Unassigned pending evidence | None traceable | None | Source requirement missing | 1 | Not recorded |
| F29 | Same evidence gap as F01. | Unassigned pending evidence | None traceable | None | Source requirement missing | 1 | Not recorded |
| F30 | Optional sound must be controllable and actually audible when enabled. | Agent 02 / Claude audio; founder for listening acceptance | `core/audio.js`, Studio controls; `claude/f30-audio-system-latest` (`61dc651`) isolated | 38/38 audio automation reported in `CODELY_AUDIO_HANDOFF.md` | Physical owner listening/volume/device acceptance remains open | 4 | Not accepted |
| F31 | All member/admin sign-ins land on `#home`; refresh preserves an authenticated route. | Claude 01; Agent 01 integration | `auth/auth.js`, `tests/e2e-auth.js`; `13318ad`; present in `f423842`, not founder master `296e24b` | Current isolated `npm run e2e:auth` passes member/admin/home/refresh checks | Founder-master integration and independent retest pending | 4 | Not accepted |
| F32 | Original complaint unavailable. | Unassigned pending evidence | None traceable | None | Source requirement missing | 1 | Not recorded |
| F33 | Original complaint unavailable. | Unassigned pending evidence | None traceable | None | Source requirement missing | 1 | Not recorded |
| F34 | Original complaint unavailable. | Unassigned pending evidence | None traceable | None | Source requirement missing | 1 | Not recorded |
| F35 | Original complaint unavailable. | Unassigned pending evidence | None traceable | None | Source requirement missing | 1 | Not recorded |
| F36 | Original complaint unavailable. | Unassigned pending evidence | None traceable | None | Source requirement missing | 1 | Not recorded |
| F37 | Original complaint unavailable. | Unassigned pending evidence | None traceable | None | Source requirement missing | 1 | Not recorded |
| F38 | Original complaint unavailable. | Unassigned pending evidence | None traceable | None | Source requirement missing | 1 | Not recorded |
| F39 | Original complaint unavailable. | Unassigned pending evidence | None traceable | None | Source requirement missing | 1 | Not recorded |
| F40 | Original complaint unavailable. | Unassigned pending evidence | None traceable | None | Source requirement missing | 1 | Not recorded |
| F41 | Original complaint unavailable. | Unassigned pending evidence | None traceable | None | Source requirement missing | 1 | Not recorded |
| F42 | Original complaint unavailable. | Unassigned pending evidence | None traceable | None | Source requirement missing | 1 | Not recorded |
| F43 | Original complaint unavailable. | Unassigned pending evidence | None traceable | None | Source requirement missing | 1 | Not recorded |
| F44 | Original complaint unavailable. | Unassigned pending evidence | None traceable | None | Source requirement missing | 1 | Not recorded |
| F45 | Original complaint unavailable. | Unassigned pending evidence | None traceable | None | Source requirement missing | 1 | Not recorded |
| F46 | Original complaint unavailable. | Unassigned pending evidence | None traceable | None | Source requirement missing | 1 | Not recorded |
| F47 | Original complaint unavailable. | Unassigned pending evidence | None traceable | None | Source requirement missing | 1 | Not recorded |
| F48 | Original complaint unavailable. | Unassigned pending evidence | None traceable | None | Source requirement missing | 1 | Not recorded |
| F49 | Signed-out state must not enter a refresh loop and must finish on the sign-in page. | Claude 01 / Agent 01 security | `app.js`, `platform/account.js`, `platform/shell.js`; `8568e6b`; isolated creative source | Current isolated auth suite verifies one load in five seconds and sign-in destination | Founder-master integration/independent retest pending | 4 | Not accepted |
| F50 | Unauthenticated requests cannot load protected application assets/routes; public auth assets remain available. | Claude 01 / Agent 01 security | `serve.js`, auth boundary, focused tests; `8568e6b`; isolated creative source | Current isolated auth suite: protected `app.js`/`shell.js` 401 and public `auth.css` 200 | Founder-master integration/independent retest pending | 4 | Not accepted |

## Later maintained directives

| ID | Complaint / expected behavior | Owner | Files and commit | Test/integration evidence | Defect / level / founder status |
|---|---|---|---|---|---|
| FDR-001 | Intelligent discovery rather than literal-only search. | Agent 02; Agent 03 QA | `core/search-intelligence.js`, `platform/library.js`; integrated `d5babcf` | Held-out 12/12 and browser evidence in master | Curator ambiguity remains; level 6; not founder accepted |
| FDR-002 | Find My Component honors intent and compatibility. | Agent 02 | library/search modules; `d5babcf` | Browser five-step selection | Registry metadata limits; level 6; not founder accepted |
| FDR-003 | Recently Used records successful copy, not views. | Agent 02 | `platform/shell.js`, `app.js`; `7889659` | Maintained browser checks | Account persistence pending; level 6; not founder accepted |
| FDR-004 | Broad licensed font catalogue. | Agent 02 | `core/fonts.js`, workspace; `4d287b0` | 270 families and preview/export parity | Private uploads pending; level 6; not founder accepted |
| FDR-005 | Functional Playground and Brand Kit customization. | Agent 02 / Agent 01 assets | workspace/customize; `7889659` | Preview/export controls tested | Private custom-font storage incomplete; level 2; not founder accepted |
| FDR-006 | Honest account-copy states and recovery. | Agents 01/02 | persistence UI/Creator; `f77a64d` | Conflicts, recovery, isolation tested | Production shared DB not active; level 5; not founder accepted |
| FDR-007 | SYNC-001 reload remains confirmed, not falsely dirty. | Agent 02 | `platform/creator.js`; `f77a64d` | Browser requires confirmed revision | Production DB pending; level 6; not founder accepted |
| FDR-008 | Code Doctor has real categories and required Other context. | Agent 02 | `lab.js`; `7889659` | 11-category deterministic browser checks | Hosted repair separate; level 6; not founder accepted |
| FDR-009 | Actionable accessibility findings without false conformance. | Agent 02 | workspace/a11y; `7889659` | Browser guidance checks | Manual accessibility remains; level 6; not founder accepted |
| FDR-010 | Optional, controllable sound. | Agent 02 / Claude | shell/workspace and isolated F30 branch | Automated preference checks | Physical listening open; level 5 in founder master, F30 level 4 for latest audio; not accepted |
| FDR-011 | Mascot UI states stay synchronized. | Agent 02 / Claude Design | `lab.js`; combined frontend | Representative browser checks | Exhaustive state/audio matrix open; level 5; not accepted |
| FDR-012 | Real member/admin account workflows. | Agent 01 backend, Agent 02 UI | `server/auth.js`, `platform/account.js` | Auth/admin browser coverage | Central membership/payment/PostgreSQL composition incomplete; level 2; not accepted |
| FDR-013 | Admin search/paging fits narrow screens. | Agent 02 | `platform.css`; `f77a64d` | 360px browser check | No current reproduced defect; level 6; not accepted |
| FDR-014 | Correct About page and expanded component library. | Claude Design, Agent 01 integration | Creative source `f423842`; 2,186 IDs on isolated branches | Recipe lint/check evidence; not founder master | Shared-file integration and complete founder acceptance pending; level 4; not accepted |
| FDR-015 | Genuine AI generation through authorized providers. | Agent 01 | AI gateway/Studio | Deterministic mode tested | Live provider-dependent and not authorized here; level 2; not accepted |
| FDR-016 | Durable cross-device database persistence. | Agent 01; Agent 03 QA | PostgreSQL branch through `ffd0fbc`; not founder master | Live repository/two-pool evidence exists; application-wide acceptance incomplete | Level 4; no real-data migration; not accepted |
| FDR-017 | Login opens full-width home with sidebar closed. | Agent 02 / Claude 01 | auth/shell CSS; founder master `f77a64d`, creative `13318ad` | Browser evidence on master and isolated auth suite | Latest creative integration pending; level 6; not accepted |
| FDR-018 | Subscription-only product; all active paid members get equal feature access; no Free/Pro/Team page. | Agent 01 | business model/auth/account/library/Studio; `296e24b` | 14/14 focused tests and complete browser suite in founder master | Independent founder-master verification pending; level 5; not accepted |
| SD-001 | Founder data, recovery data, and synthetic data are explicitly separated. | Agent 01 | data-environment/startup safeguards; founder environment branch and master | localhost `/api/auth/session` currently reports `founder` | Physical backup/founder sign-in acceptance remains private; level 5; not accepted |
| SD-002 | Interrupted sign-out conceals new tabs and survives ordinary restart until server revocation. | Agent 01; Agent 03 acceptance | `platform/account.js`, `platform/shell.js`, `auth/auth.js`, `tests/e2e-auth.js`; published `e690270c009bb7ad8deec0978b3657d897a69cd8` | Current `npm run e2e:auth` passes cross-tab/restart/offline/retry plus internal link, programmatic, Back, Forward and direct dispatcher checks | Codex 03 independently passed the pre-guard scenarios but requested the centralized route guard; final `e690270` retest is pending. Server cannot revoke offline; cleared storage/other devices cannot carry the marker; level 4; not accepted |

## Priority closure backlog

1. Recover the original F01–F48 handwritten/screenshot register and record hashes. Until then, 46 IDs cannot be truthfully audited.
2. Agent 03 independently executes the durable sign-out suite on this exact branch and tests standard browser restart/new-tab scenarios.
3. Rehearse the accepted creative/component repairs against the founder master; do not merge competing generated artifacts.
4. Resolve the six documented reduced-motion failures and the 204 motion-review metadata gaps individually.
5. Complete application-wide PostgreSQL wiring and independent two-instance/TLS/outage/restore gates before any founder-data migration.
6. Obtain explicit founder acceptance per requirement; no automated result advances a row to level 7.

Release readiness: **not declared**.

### Consolidated missing-source request

To recover F01–F29 and F32–F48 without invention, provide the original handwritten pages/screenshots at original resolution, any transcription that preserves ID labels, capture dates/context, and the commit or application version the complaint refers to. Hash each supplied file before transcription. Contextual sources already available are the F30 audio handoff, F31 authentication tests, F49/F50 security commits, the later FDR matrix and the collaborator-only recovery draft; none defines the missing 46 complaints.

## Current consolidated browser evidence

The first maintained-browser run exposed two harness assumptions rather than production fixes: it expected admin authentication to bypass F31 and land directly on `#admin`, and it expected 42 prompts after seven reviewed Phase 8 prompts raised the authoritative total to 49. The isolated harness now asserts the F31 homepage, explicitly navigates to Admin Console, and requires exactly 49 prompt cards. The complete rerun passed every maintained browser check. These harness changes and passing automation do not advance any item to founder-accepted status.
