# Codely product experience independent acceptance

**Controlled beta: NOT READY. Public production: HOLD.**

Scope: synthetic users and a local disposable JSON store. Source stayed clean. This review used Chromium through Playwright with external requests blocked in the focused probe. No real testers, production provider keys, Render traffic or founder records were used.

| Role | Exact revision |
| --- | --- |
| Current and verified local main | `f31e5277b17070f25dcea1d4b7cfe5f2d6545217` |
| Audit baseline | `9cc93dc39f4a90b2b9398845d816ee56ddb7eea2` |
| Claude 02 implementation | `055bda697fcdeaac6dc43348c2b443a4e4ab8243` |
| Claude 02 audit branch | `0c1d0da741bbb1120891b0464f99dc6821acf263` |
| Provisional remediation reviewed | `dbb15f6bb1a8803bf183bbde29c2e25215b6026e` |
| Separate subscription candidate | `296e24bcec66c8cd5afaffc54622d158524a9c1e` |
| Frozen beta source | `adbbfdc7a5b5c47e5dce41cbd477d128757775a8` |
| Separate beta extension | `75b6effb4ff689816f363c55c7537cdf21f8c007` |

All 36 Claude 02 audit evidence hashes match from the evidence directory. Git confirms `055bda6` is on the audit branch and is absent from the provisional candidate. The provisional branch is the closest published follow-up located, with canonical IDs, code tabs, command-menu, focus/reduced-motion and durable-auth patches. The complete set of product-register remediation checkpoints has not been published to a verified candidate. Assess the other rows as open, pending a founder decision, or limited to the measured behavior.

## All 28 audit rows

| ID | Independent disposition | Observed behavior or remaining check |
| --- | --- | --- |
| PX-01 | FAIL, P1 | The pricing page still advertises Free, Pro and Team on the reviewed application. The separate subscription commit is outside the provisional ancestry. Verify direct route, navigation, badges and wording together on the integrated revision. License approval stays with the founder. |
| PX-02 | FAIL, P1 | A customized accent was absent from default HTML clipboard output and present after selecting and copying CSS. This confirms the discoverability issue. Individual file copy is accurate. |
| PX-03 | FAIL, P1 | A local Ask Codely prompt about customizing the open pricing card for WordPress returned Loading State Button, 3D Tilt Image and Before / After Slider. Verified on audit and provisional. The five-intent acceptance gate remains open. |
| PX-04 | FAIL, P1 | AI route heading is Ask Codely, the separate chat is Codely AI, and the floating button says Ask AI. The two-surface naming contract is outstanding. |
| PX-05 | OPEN, founder decision | Audit sweep detected 42 sidebar links using an independent DOM count, above the proposed <=22 threshold. Count scope differs from the original 44. Route preservation after regrouping needs an implementation and founder sign-off. |
| PX-06 | OPEN, founder decision | Midnight primary is blue `#3D8BFF` and Dark primary is lime `#B9F36B`. Record the desired theme decision before grading color parity. |
| PX-07 | FAIL | Four broad queries display exactly 100 as a match count. The capped output is presented without a cap label. |
| PX-08 | FAIL | Posting a query in the Components route keeps Featured selected across the exercised queries. |
| PX-09 | FAIL, sampled | A top-five contact-form query returned three plainly irrelevant results and only one exact contact form. Booking returned one sensible result. A broader held-out ranking score is still required after remediation. |
| PX-10 | FAIL, sampled | Highlighted Pricing Card exposes raw hex labels for three colors. The remaining 22-ID role-label gate requires exact implementation evidence. |
| PX-11 | FAIL, sampled | In the actual ZIP, the selected accent reaches HTML, React, TSX, Next and Systeme.io. It is absent from the Tailwind artifact, and the sampled README lacks a limitation statement. |
| PX-12 | OPEN, source only | Timing limitation explanation absent from inspected UI strings. Four unsupported JS-timer resources need explicit browser evidence and copy review. |
| PX-13 | OPEN, founder decision | Fresh synthetic sign-in stays on the boot gate more than 2.2 seconds after shell visibility. This fails the proposed non-blocking threshold if approved. |
| PX-14 | PARTIAL | Audit concern remains plausible on a 320px screen. Independently measured preview iframe begins at y=676 in the 390x844 viewport and passes the literal y<844 criterion for the sampled pricing card. This is a partial viewport and resource result. |
| PX-15 | PASS on Claude 02 | Mobile FAB is 48x48 and icon-only at 320/360/390 in all three themes. Its accessible name stays Ask Codely AI. Enter opened it and closing restored focus across the nine combinations. Base had a 102x48 pill at 390. |
| PX-16 | FAIL | Admin document width is 636 at viewport widths of 320, 360 and 390 on audit and provisional. The local account table appears within an internally scrolling wrapper and does not rule out other page overflow. Tablet and desktop meet the sampled viewport widths. |
| PX-17 | FAIL | Browser offline mode was active. The route still loaded, with no visible offline status message after 1.1 seconds. |
| PX-18 | OPEN | Design Atlas and Reference Studio render and still lack the shared page heading treatment in the audited source. Measured semantic gap separately under PX-20. Visual parity needs product sign-off. |
| PX-19 | OPEN | Experience source shows named text buttons with descriptions and a separate selected preview stage. Missing per-item thumbnails/concept labels is corroborated in source. Treat as a catalog presentation decision. |
| PX-20 | FAIL | Account, Motion Studio, Motion Director, Codely 2050, Design Atlas and Reference Studio each publish generic Page loaded. DOM live-region evidence only. |
| PX-21 | OPEN, founder decision | Header y=0 at 390 and 1440. Hero eyebrow y=205 at 1440, exceeding proposed y<=140. Confirm the reference before changing layout. |
| PX-22 | PASS on Claude 02 | Floating label RGB changed from near-black to off-white in Light. The nominal pill-color contrast moved from 1.01:1 to 16.43:1. All three themes pass with margin, including against a light underlying surface at the measured 0.95 opacity. |
| PX-23 | PASS on Claude 02 | Two fixes verified separately. AI Studio icons 22px and Dashboard icons 20px across 21 viewport/theme profiles, 320–1920px. At 390px, the Studio prompt's top moved from y=1293 to y=765. |
| PX-24 | FAIL, sampled | On provisional, submitting modern contact form then navigating to Account leaves that query in the topbar field. |
| PX-25 | NOT REPRODUCED in sampled fresh chat | Mobile chat body scrollTop was 0 on open in all nine profiles. Content exposure in other entry modes, retained conversation and desktop remains open. |
| PX-26 | OPEN, sample and source | Pricing Card Customize uses control labels and no general update/export explanation. Copy must reflect the Tailwind exception. |
| PX-27 | PROPOSED | Source review did not find the proposed home lesson link. No human usability acceptance ran. |
| PX-28 | FEATURE LIMITATION | Full professional client workflow UI was not independently exercised. Raw client APIs do not establish user-facing acceptance. |

The Claude 02 patch can enter selective integration review because the four changes passed in scope. Repeat the four checks after integration. The product audit branch and provisional review branch still have measured issues involving default copy, local AI context, mobile admin and subscription wording. Preserve route IDs, rights and prior repairs.

## Feature-level regression matrix

| Feature | Evidence and result |
| --- | --- |
| Auth, roles and session | Both unit suites pass role, paid-member expiry, renewal, throttle and authorization contracts. Browser suite passes synthetic member/admin home and collapsed sidebar. The audit auth suite times out when the pending sign-out Retry control disappears during activation. The log shows navigation to sign-in and does not establish exposure. See candidate-specific auth results below. |
| Catalog and filters | 2,186 recipe records, 57 registry/runtime categories, repository checks pass. Search, filtering, approved-result routing and formats launch in Chromium. Relevance, capped counts and sort defaults stay open. |
| Customization, preview and export | Targeted customization, default and changed CSS, actual clipboard and ZIP tested on the pricing card. Framework export bytes are sample evidence. No claim of exhaustive framework re-import. Legacy CSP assertion fails on both broad runs. Targeted legacy frames load a CSP with `sandbox=allow-scripts`, and offscreen frames defer srcdoc. |
| Workspace, projects and brand | Maintained Chromium passes project creation, account-copy conflict handling, local draft refresh, local save and Brand Kit application. Unit HTTP covers two synthetic account sessions and project ownership. Production Postgres failover, live backups and cross-device store are separate gates. |
| Creative and authoring | Studio suite and maintained tests cover specified backgrounds, design controls, reference search, Motion controls, export, Playground and prompt actions. Route sweeps add availability evidence for the named modules. Full manual behavior of each creative feature remains outside this sample. |
| AI | Demo and deterministic provider fixtures pass validation, failure and result-action scenarios. Local context finding confirmed. No paid AI access or live provider safety claim. |
| Accessibility | Provisional Chromium confirms narrowed focus handling, font accessible names and 390px keyboard selection, tab-panel associations, command-menu empty and active state, account-menu focus in three themes, modal Escape/focus restoration and reduced-motion sign-in status. No actual screen-reader speech, Firefox, Safari or physical device results. |
| Recovery | Tested refresh, JSON/local drafts and network transitions in the named suites. Offline indicator missing. No hosted database or founder environment acceptance. |

## Defensive review scope

Ordinary synthetic authorization, sign-in throttling, CSRF/origin checks, role boundaries, session invalidation, non-owner project access, bounded request shape, tenant-scoped AI context and export checks were exercised by the suites. npm audit returned zero advisories in the provisional dependency tree. The tracked worktree has an example env file and no tracked runtime .env or account store at the checked tip. This filename check does not replace a historical secret scan. Provider configuration and status are server-side in the inspected code. Read-only tool declarations, escaped chat rendering and opaque preview isolation are present. Full hosted log redaction, provider egress, sanitizer coverage and deployment config need staged evidence. Treat the isolated legacy CSP assertion failure as unresolved reliability evidence and keep the sandbox policy.

No critical data exposure was observed in these tests. Audit sign-out retry test failure and the legacy timing failure remain distinct from exposure. High-severity release blockers include subscription correctness and unresolved integrated acceptance. Moderate priority includes the confirmed mobile admin overflow, export limitation disclosure and missing offline status. Keep exact revisions and synthetic-only evidence with the owning agents.

## Test results, runtime and independent disposition

| Check | Claude audit `0c1d0da` | Provisional `dbb15f6` |
| --- | --- | --- |
| Lint, repository checks and unit suite | PASS, 235/235 | PASS, 236/236 |
| Maintained broad Chromium | 188 pass, one failed legacy preview CSP assertion | 206 pass, one failed legacy preview CSP assertion |
| Maintained authentication Chromium | 23 pass, aborted at interrupted sign-out Retry timeout | 33 pass across two fresh complete runs, including retry, new tab, simulated restart, offline and confirmed revocation |
| Maintained Studio Chromium | 59 pass | 48 pass on the earlier provisional branch |
| Engine stabilization sampling | 34 checkpoints preserved of 159 scheduled, stopped after persistent browser policy prevented file:// loading in this engine | 9 partial checkpoints preserved, stopped after the same file:// policy failure |
| GitHub CI | No run at this revision | No run at this revision |

The engine's file:// error was `ERR_BLOCKED_BY_ADMINISTRATOR`. It is a browser policy limitation. The maintained standalone app test served the compiled export over HTTP and passed on both revisions. Partial engine results also flag responsive and contrast candidates. Treat those as scoped automated flags until independently confirmed on the intended exact integration target. Do not use this stopped run as total component acceptance. The broad CSP test still fails its fixed timing assertion while separately loaded legacy frames show the expected policy. The existing test must be stabilized without relaxing isolation.

Local main matches GitHub `f31e5277b17070f25dcea1d4b7cfe5f2d6545217`. Its GitHub run 50607023650 passed Linux, Windows and Chromium. This does not cover either product branch. Doctor found a clean current checkout and current dependencies. The workflow fixture exercises fast-forward, dirty/divergent preservation and lockfile refresh. Port 8080 was reserved by Cloud. The loopback runtime used disposable ports. Main `127.0.0.1:39263` and provisional `127.0.0.1:54897` both returned session HTTP 200 and anonymous projects HTTP 401. Provisional startup printed `dbb15f6`, which matches its checked-out full SHA. Main startup verification used the spawned process working directory and Git SHA. Both servers exited. Neither was the founder's device.

The frozen beta source passed 5/5 local contract tests. The separate 30-day preparation passed 6/6, including configured duration, tester-specific extensions and record preservation in the tested fixture. Provider-disabled AI throttle smoke on provisional returned HTTP 503, 503 and 429 under a two-request local cap. This verifies rejection at the configured local boundary without invoking a provider.

## Measured performance

Linux Cloud, Intel Xeon Platinum 8573C, 2-CPU cgroup quota, Node 24.22.3, Chromium 156. Warm authenticated navigation with external requests blocked, three browser observations per viewport. Main's comparison overlapped a Studio run. The provisional timing probe ran after the wider browser sweep had stopped. Treat branch differences as descriptive, without attributing them entirely to inventory growth.

| Browser observation | Main, 809 recipes | Provisional, 2,186 recipes |
| --- | ---: | ---: |
| Decoded JavaScript per measured home reload | 2.36 MB | 4.83 MB |
| Resource Timing entries | 60–61 | 122–123 |
| Warm render readiness, median | 2.10 s | 2.37 s |
| Chromium used JS heap sample range | 14.9–25.0 MB | 27.7–35.5 MB |
| Mobile grid / search / preview median | 1.24 s / 1.41 s / 0.61 s | 1.60 s / 1.19 s / 0.88 s |
| Desktop grid / search / preview median | 0.81 s / 0.88 s / 0.52 s | 0.58 s / 0.65 s / 0.33 s |
| Desktop demo AI result median | 1.00 s | 0.86 s |

Grid and search clocks stop at rendered matching DOM. Preview clock stops when the iframe is assigned its source. This does not measure paint-complete. The inventory is eagerly loaded in the measured route. Gallery frames defer offscreen initialization. Heap samples are JavaScript heap observations, excluding other browser memory. Keep cold-start, realistic concurrent load and production-host performance open.

Seven synthetic registry runs per size on provisional measured median batches of 50 searches at 81.8ms (809), 356.9ms (1,500), 444.9ms (2,000) and 188.6ms (2,186). The 2,000-record maximum was 549.7ms against the maintained 750ms threshold. These short timings varied by run order and workload, so the sequence is not a scaling model. Use the raw samples and controlled concurrency to compare future revisions.

## Release gates and routing

| Gate | Disposition | Required evidence or owner |
| --- | --- | --- |
| Inventory and core Chromium flows | PASS, observed scope | 2,186/57, lint, repository and independent demos |
| Final combined revision and CI | BLOCKED | Codex 02 prepares the exact integrated revision and retains accepted source. Run checkout-matched CI. |
| Subscription and access wording | FAIL | Codex 01 and Codex 02 integrate approved subscription behavior. Claude 02 and founder confirm language. |
| Small-screen admin and export disclosure | FAIL | Codex 02 fixes overflow and verifies Tailwind parity or transparent behavior with Claude 02. |
| Auth, privacy and security | PASS in provisional synthetic fixtures, deployment BLOCKED | Codex 01 preserves confirmed revocation and verifies HTTPS configuration, data storage, log redaction and recovery in approved isolated staging. |
| Shared accessibility | PASS in measured provisional Chromium checks, residual gates BLOCKED | Pending broader interaction, real assistive technology and remaining component findings. |
| Preview CSP and runtime reliability | FAIL in the maintained assertion | Codex 02 diagnoses readiness, asserts sandbox/CSP on a loaded preview and verifies clean repeat. |
| Full portability, performance and recovery | BLOCKED | Additional browsers, physical devices, bounded staged contention, persisted data restore and authorized hosted smoke. |
| Controlled beta and founder acceptance | NOT READY | Fulfill the exact integrated gates before approval. No deployment activity performed. |
