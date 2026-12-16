# Codely continuation checkpoint

Updated: 2026-12-13
## Milestone 3.6 frontend sync checkpoint

- Agent 02 consumed the finalized Project Core contracts from `8deae09` without adding routes, storage, schemas or database behavior.
- `core/persistence-ui.js` is the reusable version-1 presentation state machine. Creator now distinguishes **Saved on this device**, **Unsaved changes**, in-flight account saving, a confirmed server revision, offline/unconfirmed writes, conflicts, session expiry and account changes.
- A response can advance the UI only when request ID, account ID and local revision still match. Editing during a save invalidates that response and preserves the newer local draft.
- Existing local recovery, conflict reload-with-backup and conflict duplication remain active. Account-scoped cache, private-asset and confirmed-statistics helpers are implemented and unit-tested but are not surfaced as working services because Agent 01 has not published those endpoints.
- Claude Design retains the global header/search, navigation, dashboard and shared visual-system work. Do not fold that hotfix into this persistence contribution.

Exact continuation: Agent 01 reviews the consumer against the finalized contract, then Agent 03 repeats the two-account/session/conflict browser cases on the contribution branch. PostgreSQL, assets and account statistics remain unavailable until their backend gates pass.

## Agent 02 functional-excellence checkpoint

- Branch `codex/agent02-functional-excellence` preserves the published Milestone 3.6 frontend synchronization contribution and adds only independent frontend behavior.
- Implemented: clipboard-confirmed Recently Used, one 270-family open-source font catalog shared by Playground and Brand Kit, preview/export font parity, deterministic Code Doctor categories, actionable accessibility remediation prompts, opt-in sound/volume controls, and synchronized Mascot Studio state/popup behavior.
- Agent 03's immutable search-gold files are now available and Agent 02's separate search-intelligence contribution is queued for semantic integration after this checkpoint.

## Agent 02 pre-launch correction checkpoint

- Branch `codex/agent02-prelaunch-frontend-corrections` preserves the accessibility contribution and the published audit/specification work.
- Runtime correction `7b1f415` renders the real authenticated Settings account, labels browser-local data and explicit Creator account copies accurately, labels external platform pages as manual guides, and fixes legacy dialog hidden/inert/focus behavior.
- `CODELY_PROJECT_CORE_CONTRACT_PROPOSAL.md` is a frontend proposal only; Agent 01 must approve/freeze the final summary and persistence mappings before implementation.
- Claude Design's navigation/onboarding work should start from `CODELY_CLAUDE_DESIGN_HANDOFF.md`; no broad navigation redesign is included in this branch.

## Current integration baseline

- Founder environment stabilization is integrated: founder mode requires a private external data directory and verified marker, refuses synthetic/test paths, exposes only a safe environment label, and starts reproducibly through `tools/start-founder.ps1`. Normal authentication was verified against the authorized recovery copy and survives server restart; private records remain outside Git.
- Agent 03's published QA foundation through `8beb9c3` and Agent 02's frontend persistence consumer are integrated without merging the incomplete PostgreSQL branch.
- Current combined evidence: 136/136 automated tests, 29/29 independent contracts/HTTP, 21/21 adapted browser, maintained E2E, 28-route smoke audit, lint clean and authoritative check 809 components / 57 chunks / 300 reduced-motion recipes / 953 Knowledge resources with zero production validator warnings.
- Permanent QA intentionally retains 202 reduced-motion review records (197 unreviewed, five stale metadata records), two ambiguous bare resource IDs and search relevance gaps. Composite `resource.key` values are canonical and collision-free; the six-sample motion regression presently fails 6/6 and is an open remediation gate.

- GitHub pull request #1 integrated Agent 01 checkpoints A–E and the additive AI-3 contract at `e561208`.
- The local `codex/codely-master-recovery` candidate starts from `origin/main` / `57a9887` and integrates Agent 01 through `08a264d` plus Agent 02 through `01ffb33` without replacing either source branch.
- Agent 02's explicit Creator account-copy and conflict workflow is now present in the local candidate.
- Agent 03's QA reconciliation is available at `b3d2780`; it changes no production runtime and must be integrated selectively from its older base. Newer reported Agent 03 checkpoints remain unavailable.
- Agent 03's current-contract two-account acceptance and verified reconciliation records are integrated at `629a4d9`.
- Critical acceptance fixes are preserved at `c40ebf1`: late cancellation produces no subsequent tool events or dispatches, and published-registry results cannot use empty, unknown or mismatched provenance.
- Agent 02's final acceptance commits `f7e7cf0`, `e00be80` and `dc84b86` are integrated as `dda55a8`, `86433bc` and `fbc6032`.
- Agent 02's accessibility commits `86bceb9` and `db89e55` are integrated as `7ce1449` and `15debf2`; all 809 recipes clear the component audit and 300 include reduced-motion handling.
- The combined candidate passes 125/125 automated tests and the complete maintained browser suite.
- The recovered Agent 03 contracts/HTTP suite passes 29/29, and Agent 02's adapted browser harness passes 21/21 twice consecutively with no failed, blocked or untested requirements.
- Agent 01's `codex/agent01-knowledge-core-corrections` contribution is integrated after `84eb7f9`: Knowledge synchronization indexes 953 approved resources with zero errors and zero warnings. Independent Agent 03 review found no contribution defect.

## Next three product tasks

0. Preserve the verified founder environment: use the external founder directory only through `tools/start-founder.ps1`; never package it, and re-run normal sign-in after restart. This provides durable local access only, not cross-device synchronization.

1. Agent 01/03 independently validate and integrate the pre-launch correction contribution into the published recovery branch, then rerun all gates on the exact merged commit.
2. Founder privately confirms whether the three-record non-test account store identified in `CODELY_FOUNDER_DATA_DISCOVERY.md` contains the canonical founder identity; export browser workspace data from every used PC/laptop profile without committing it.
3. After approval, Agent 01 versions the Project Core mapping and implements repository interfaces, schema guards and PostgreSQL adapters against an isolated synthetic test database. Do not connect or migrate founder data in that batch.

The website remains local-only at `http://localhost:8080`. GitHub publication is source synchronization, not deployment. Milestone 3.6 and 3.7 are approved planning targets, but paid services, real-data migration and public deployment require separate founder approval.

Milestone 3.6A planning is recorded in `CODELY_PERSISTENCE_INVENTORY.md`, `CODELY_FOUNDER_DATA_DISCOVERY.md`, `CODELY_REAL_DATA_AUDIT.md`, `CODELY_DATABASE_ARCHITECTURE_PROPOSAL.md`, `CODELY_DATA_MIGRATION_PLAN.md`, `CODELY_ENVIRONMENT_SEPARATION.md` and `CODELY_CROSS_DEVICE_ACCEPTANCE_PLAN.md`. The exact continuation point is an isolated PostgreSQL adapter proof only after founder confirmation and approval.

## Blocked work

- Search intelligence acceptance remains blocked until `qa/agent03/search-gold.cjs`, `search-gold.json`, `search-score.cjs`, `CODELY_SEARCH_GOLD_CONTRACT.md`, and `CODELY_AGENT02_SEARCH_HANDOFF.md` are physically available and hash-verifiable.
- Agent 03 checkpoints `70e497f`, `b2c553e` and `0526c45` remain unavailable; do not infer their contents.
- Agent 03's original QA Git commit remains unavailable, but its recovered file-level QA contribution and Agent 02's adapted browser harness are integrated and passing.
- Agent Pack UI remains blocked because current Creator kit blocks use `resourceId: null` and cannot be resolved by the approved production Smart Block registry.
- Hosted forms/leads await approved privacy, retention, spam, consent and persistence contracts.
- Live-provider evaluation requires an owner-configured server key; deterministic demo output must remain labelled.
- Complete-project WordPress, GoHighLevel, Systeme.io and other external-platform adapters are not implemented or verified.
- Client identities, team roles and binary Brand Vault assets require additional authorized backend contracts.

## Search intelligence continuation

- Agent 02's contribution uses one shared deterministic ranker across browser discovery and server Knowledge Core retrieval. It does not change the Agent 03 gold fixture.
- Agent 03 should rerun the original scorer, independently label the 88 curator-required rows, and correct only demonstrably invalid fixture derivations through its own review process. In particular, empty acceptable/highly-relevant sets create mathematical aggregate ceilings.
- Agent 01 should integrate the contribution only after exact-commit regression validation. The next product improvement is a reviewed platform-compatibility model; do not infer native platform support from code-export guidance.

## Required gates

Current combined validation passes `npm run lint`, `npm test`, `npm run check` and `npm run e2e`. Re-run all four after any consolidation change. Verify the isolated founder account database separately because `.data` and synthetic test data are intentionally excluded from Git and transfer archives.
