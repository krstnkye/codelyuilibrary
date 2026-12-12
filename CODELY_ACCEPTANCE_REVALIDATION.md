# Active Acceptance Revalidation

The older `culibrary` checkpoint reported 11/29 HTTP checks and 10/17 targeted browser checks. Those exact harnesses are not part of active checkpoint `57a9887`; this document maps their requirements to active tests and source contracts.

The migrated HTTP harness currently passes 27/29. The two failures are actionable active-contract findings: cancellation can dispatch four tools after a late adapter return, and structured validation accepts a claimed registry provenance object without required identifiers. The migrated browser harness is not yet a valid active-UI score because Creator and AI Studio selectors/contracts changed; the active maintained `npm run e2e` passes.

| Requirement | Active evidence | Status |
|---|---|---|
| Account-scoped AI budgets | `tests/ai-provider.test.js` shared budget tests; `tests/server.test.js` status scope | Resolved in active tests |
| Server-wide AI allowance | AI provider allowance/enforcement tests | Resolved in active tests |
| Six-call tool bound | `tests/knowledge.test.js`, `server/ai/agent.js` `MAX_TOOL_CALLS` | Resolved in active tests |
| Mode-specific authorization | `server/ai/modes.js`, provider/agent tests | Resolved in active tests |
| Cancellation | Provider cancellation tests pass, but migrated late-return contract observed four dispatched tools | Partially resolved; Agent 01 review required |
| Resource compatibility | Provider compatibility validation and Smart Block compatibility tests | Resolved in active tests |
| Implementation source grounding | Approved registry grounding tests | Resolved in active tests |
| Structured output validation | AI contract/provider validation tests | Resolved in active tests |
| Source and variant provenance | Variant-safe provenance tests pass; migrated negative test accepts empty claimed identifiers | Partially resolved; Agent 01 review required |
| Customization/export parity | Compiler/export ZIP tests pass; complete interactive variant customization matrix remains narrower | Implemented, broader UI validation pending |
| Preview isolation | Sandbox CSP, opaque-origin and network-boundary browser checks | Resolved for tested preview paths |
| Project Brain ownership | Project store/Brain tenant isolation and context tests | Resolved at engine/API-contract level |
| Account synchronization | Revision-safe sync tests and stale async result tests | Resolved at client/engine level; full UX remains pending |
| Late successful write handling | `tests/project-sync.test.js` stale result assertions | Resolved in active tests |
| Canonical compiler integration | `tests/platform-engines.test.js`, standalone compiler browser checks | Resolved for canonical standalone exports |
| Quality Engine integration | Measured/heuristic findings and export tests | Resolved for engine/export contracts |
| Agent Pack archive correctness | `tests/intelligent-infrastructure.test.js` inspects entries, hashes and secrets | Resolved for eligible standalone projects |

No older failure is marked resolved solely because a source symbol exists; each status above cites executed tests or repository checks.
