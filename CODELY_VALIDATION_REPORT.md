# Codely master candidate validation report

Date: 2026-12-12

Branch: `codex/codely-master-recovery`

## Integrated source

- Base: `origin/main` / `57a988776a9027488a6d2b6a6ab907df1c02c542`
- Agent 01 backend: `08a264d65a8f67f984ad761098f1ebf15a1b17a1`
- Agent 02 frontend: `01ffb331b6c372bf5f47fa1d1e4fef48e4421ead`
- Selective Agent 03 QA: current-contract two-account server acceptance, coordination instruction and verified reconciliation records from `b3d2780bf1bd8cbe63202c0959582b7629905731`
- Critical acceptance corrections: late-cancellation dispatch and registry-provenance validation at `c40ebf199bbfd3b54d11e61c680386dce0879976`
- Recovered Agent 03 QA: four executable files and eight historical reports from `Codely_Agent03_Full_QA_Recovery.zip`, integrated at `ae74a9a435498c5807bd29dc29361f49222a0647`

## Fresh commands and results

| Command | Result |
|---|---|
| `npm run lint` | Passed: 250 files and 809 recipes |
| `npm run check` | Passed: 809 components, 57 chunks, 949 approved resources, 42 prompts; 0 registry errors |
| `npm test` | Passed: 122/122 |
| `node --test qa/agent03/contracts.cjs qa/agent03/http.cjs` | Passed: 29/29, including the original late-cancellation and claimed-provenance assertions |
| `npm run e2e` with existing Playwright and Chrome | Passed: complete authenticated suite; no console errors |
| `node qa/agent03/browser.cjs` | Historical harness executed: 1/11 passed; ten failures are recorded as selector/contract migration or unimplemented-product findings, not hidden or skipped |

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

## Known limitations

- Hosted-provider evaluation was not run because no owner API key was supplied; deterministic/demo behavior remains labelled.
- AI usage counters are process-local development safeguards, not durable billing records.
- AI Studio does not yet present every additive AI-3 usage/progress field.
- Creator kit blocks still use `resourceId: null`, so production Agent Pack download UI remains blocked.
- Complete-project WordPress, GoHighLevel, Systeme.io and other external platform adapters are not verified.
- Hosted forms/leads require an approved privacy, retention, spam and persistence policy.
- Agent 03's original Git object `6770902c` is not available from the official remote, but the founder-supplied recovery archive passed all 12 manifest hash checks and its four executable QA files are integrated.
- The recovered browser harness predates Agent 02's current selectors and also expects an explicit compatible-resource selector, motion-producing demo result, customization/export parity, network-denial instrumentation and variant-attribution behavior that are not all implemented. It remains a preserved acceptance target; `npm run e2e` is the maintained passing browser baseline.
- Agent 03 checkpoints `70e497f`, `b2c553e` and `0526c45` remain unavailable and were not inferred.

No test was weakened, deleted or skipped to obtain these results.
