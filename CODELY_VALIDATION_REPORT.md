# Codely master candidate validation report

Date: 2026-12-13

Branch: `codex/codely-master-recovery`

## Current founder-environment and QA integration checkpoint

The current checkpoint integrates the verified founder-environment safeguards, Agent 03's published quality foundation through `8beb9c3`, and Agent 02's frontend-only persistence state consumer. The unfinished PostgreSQL contribution remains separate and no founder record was migrated or committed.

| Command / check | Fresh result |
|---|---|
| `npm test` | Passed: 136/136 |
| `npm run lint` | Passed: 306 files and 809 recipes |
| `npm run check` | Passed: 809 components, 57 chunks, 300 recipes with reduced-motion rules and 953 approved Knowledge resources; zero production registry/Knowledge errors or warnings |
| `npm run qa:tier-b` | Passed: 29/29 contracts and HTTP acceptance |
| `npm run e2e` with installed Chrome and standard site isolation | Passed: complete maintained authenticated suite |
| `node qa/agent03/browser.cjs` with installed Chrome | Passed: 21/21; zero failed, blocked or untested |
| `npm run qa:routes` with installed Chrome | Passed: 28 routes, zero page, console or request failures |
| `npm run qa:search-score` | Diagnostic baseline retained: held-out precision@5 0.4, highly relevant top result 0.333, compatibility 0.667 |
| `npm run qa:motion` | Diagnostic backlog retained: 202 records (197 unreviewed and five stale metadata records) |
| `npm run qa:motion-regression` | Open remediation: all six sampled components fail the stricter reduced-motion probe; assertions were not weakened |

The canonical Knowledge resource identifier is `resource.key` (`type:id`). The distinct keys `product:ai`, `documentation:ai`, `product:playground` and `documentation:playground` resolve without collisions; bare IDs remain non-canonical display/backward-compatibility metadata.

## Integrated source

- Base: `origin/main` / `57a988776a9027488a6d2b6a6ab907df1c02c542`
- Agent 01 backend: `08a264d65a8f67f984ad761098f1ebf15a1b17a1`
- Agent 02 frontend: `01ffb331b6c372bf5f47fa1d1e4fef48e4421ead`
- Selective Agent 03 QA: current-contract two-account server acceptance, coordination instruction and verified reconciliation records from `b3d2780bf1bd8cbe63202c0959582b7629905731`
- Critical acceptance corrections: late-cancellation dispatch and registry-provenance validation at `c40ebf199bbfd3b54d11e61c680386dce0879976`
- Recovered Agent 03 QA: four executable files and eight historical reports from `Codely_Agent03_Full_QA_Recovery.zip`, integrated at `ae74a9a435498c5807bd29dc29361f49222a0647`
- Agent 02 final browser acceptance: original commits `f7e7cf0`, `e00be80` and `dc84b86`, integrated as `dda55a8`, `86433bc` and `fbc6032`

## Fresh commands and results

| Command | Result |
|---|---|
| `npm run lint` | Passed: 809 recipes (249 exported source files; 250 in the worktree while ignored browser evidence existed) |
| `npm run check` | Passed: 809 components, 57 chunks, 949 approved resources, 42 prompts; 0 registry errors |
| `npm test` | Passed: 123/123 |
| `node --test qa/agent03/contracts.cjs qa/agent03/http.cjs` | Passed: 29/29, including the original late-cancellation and claimed-provenance assertions |
| `npm run e2e` with existing Playwright and Chrome | Passed: complete authenticated suite; no console errors |
| `node qa/agent03/browser.cjs` | Passed: 19/19; 0 failed, 0 blocked and 0 untested |

## Validated boundaries

- Account-scoped and server-wide AI allowances, concurrent reservation and provider-failure reporting.
- Four tool rounds, six executed tool calls, mode authorization, malformed/unknown/oversized requests and cancellation.
- Late adapter cancellation now prevents every subsequent tool event and dispatch; the deterministic regression aborts on the tools-progress event and observes zero tool events and zero executions.
- Approved registry grounding, implementation source retrieval, compatibility filtering and variant-safe provenance.
- Published-registry provenance requires resolvable approved identifiers and matching component/resource metadata; empty, unknown and mismatched claims are rejected while deterministic local results remain valid.
- Safe relative generated paths and typed customization validation.
- 809-source runtime inventory, 57 chunks and Knowledge Core synchronization.
- Tenant-isolated project persistence, optimistic revisions, failed-write recovery and Project Brain revisions.
- Explicit Creator account copies, stale conflict handling, local-draft preservation, reload and duplication.
- Canonical compiler preview/export parity, standalone HTML, Blueprint ZIP and three-page funnel navigation.
- Quality Engine checks, sandbox isolation and reduced-risk form behavior.
- Agent Pack archive contents, per-file hashes, authorized assets, safe paths and truthful limitations.
- Three themes, 360px Creator/admin layouts and critical authenticated routes.
- Explicit approved-resource selection, animated preview advancement, typed customization/preview/export parity, variant attribution and Creator compiler/Quality review.

## Known limitations

- Hosted-provider evaluation was not run because no owner API key was supplied; deterministic/demo behavior remains labelled.
- AI usage counters are process-local development safeguards, not durable billing records.
- AI Studio does not yet present every additive AI-3 usage/progress field.
- Creator exposes compiler and Quality-backed project exports; complete Agent Pack download remains limited to projects whose selected resources satisfy the Agent Pack registry contract.
- Complete-project WordPress, GoHighLevel, Systeme.io and other external platform adapters are not verified.
- Hosted forms/leads require an approved privacy, retention, spam and persistence policy.
- Agent 03's original Git object `6770902c` is not available from the official remote, but the founder-supplied recovery archive passed all 12 manifest hash checks and its four executable QA files are integrated.
- Agent 02's adapted Agent 03 harness now exercises all 19 preserved Creator and AI-2 product requirements and passes without blocked or omitted checks.
- Agent 03 checkpoints `70e497f`, `b2c553e` and `0526c45` remain unavailable and were not inferred.

No test was weakened, deleted or skipped to obtain these results.

## Knowledge Core correction contribution

The separate `codex/agent01-knowledge-core-corrections` branch starts at validated master commit `2b4a3d6` and completes four previously excluded Codely 2050 records without changing Agent 02-owned recipes, UI or browser harnesses.

The complete range is now integrated into `codex/codely-master-recovery` after `84eb7f9`. Combined master validation reproduces 124/124 automated tests, 29/29 Agent 03 contract/HTTP checks, 19/19 adapted browser checks and the complete maintained browser suite. Independent Agent 03 review of exact contribution commit `c689321` found no confirmed defect.

| Command / check | Fresh result |
|---|---|
| `npm run lint` | Passed: 809 recipes and 248 source files |
| `npm run check` | Passed: 809 runtime components, 57 chunks, 953 approved resources and 42 prompts; 0 Knowledge errors and 0 Knowledge warnings |
| `npm test` | Passed: 124/124 |
| `npm run e2e` with `CHROME_PATH` set to installed Chrome | Passed: complete maintained authenticated browser suite; no console errors |
| Focused Knowledge tests | Passed: registry inclusion plus complete Codely 2050 schema/render/export contract |
| Concept-preview browser check | Passed for all four at 360px and 1280px: accessible labels present and no horizontal overflow |

Kinetic Type now has six editorial sections; Depth Map has five photographic narrative sections; Sound Garden has five opt-in audio/composition sections; Topology has five operational-map sections. All define responsive, accessible and reduced-motion behavior. Their exports remain honest prompt/Blueprint specifications: no executable live implementation is claimed. Their Agent 01 contribution did not change the 69 component-level warnings; the separate Agent 02 batch below now resolves them.

## Agent 02 accessibility stabilization

The dedicated `codex/agent02-final-accessibility-stabilization` contribution starts from synchronized master `36eead4`. It replaces URL-based `about:srcdoc` discovery with an attached iframe element and supported `ElementHandle.contentFrame()` access, then proves timeline advancement with bounded `requestAnimationFrame` polling. A reduced-motion context validates representative registry components, AI Studio and Creator previews, and downloaded CSS. The Glass Hero fallback now wins its cascade.

The component audit moved from 69 warnings to 0 without applying a global `animation:none`: affected recipes use scoped, near-instant, single-iteration fallbacks so content and necessary interaction feedback remain available. Canonical runtime and Knowledge artifacts were regenerated through `npm run components:export`.

Fresh results: 125/125 automated tests; 29/29 Agent 03 contracts/HTTP; 21/21 adapted browser checks in five consecutive runs; complete maintained E2E suite; lint 252 files/809 recipes; repository check 809 components/57 chunks/953 resources with zero errors and zero warnings.

## Final Milestone 3.5 integrated checkpoint

Agent 02's accessibility implementation commits `86bceb9` and `db89e55` are integrated into `codex/codely-master-recovery` as `7ce1449` and `15debf2`. The read-only Milestone 3.6A persistence audit and Agent 02's frontend audit at `8a4c5e5` are also preserved without changing application persistence or external data.

Fresh combined results on 2026-12-13:

| Command / check | Result |
|---|---|
| `npm test` | Passed: 125/125 |
| `npm run lint` | Passed: 252 source files and 809 recipes |
| `npm run check` | Passed: 809 components, 57 chunks, 953 approved resources, 42 prompts; 0 registry errors, 0 registry warnings, 0 Knowledge errors and 0 Knowledge warnings |
| `node --test qa/agent03/contracts.cjs qa/agent03/http.cjs` | Passed: 29/29 |
| Maintained `npm run e2e` | Passed: complete authenticated suite with no console errors |
| Adapted `qa/agent03/browser.cjs` | Passed: 21/21 twice consecutively; 0 failed, blocked or untested |

The earlier Windows Chromium site-instance crash is resolved in the test setup without disabling site isolation. The synthetic parent page now receives a localhost HTTP SiteInstance before the opaque-origin `srcdoc` child is attached and the harness waits for the actual child document. Chrome passes 21/21 twice, Edge passes 21/21, and the maintained Chrome suite passes using standard security settings. Preview iframes remain opaque-origin sandboxes without `allow-same-origin`. See `CODELY_BROWSER_VALIDATION_REPORT.md`; independent Agent 03 reproduction remains the final acceptance gate.

## Final prelaunch frontend integration

Agent 02 commits `fa964b1`, `7b1f415` and `65be3d9` are integrated after master `30789df`. They preserve the accessibility and Knowledge gates while adding truthful authenticated-account Settings, browser-local workspace disclosure, accessible legacy dialogs, accurate manual-integration labels, V1 launch documentation, the Project Core proposal and Claude Design handoff.

Fresh combined validation remains 125/125 automated, 29/29 contracts/HTTP, 21/21 adapted browser on Chrome and Edge, complete maintained E2E, 809 runtime components, 300 reduced-motion recipes, 953 approved resources, and zero registry or Knowledge errors/warnings.
