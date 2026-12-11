# Codely next steps

Updated: 2026-12-11

## Stabilization gate

Agent 01 checkpoints A–E and the additive AI-3 backend contract were merged through GitHub pull request #1 at `e561208`. The merge is content-identical to the validated branch checkpoint. Do not begin another major backend expansion until Agent 03 reconciliation and the relevant Agent 02 consumer work are available for combined validation.

## Next three priorities

1. Agent 03: reconcile its unavailable source package semantically against this branch, then rerun the combined test and browser suites. Do not replace either tree wholesale.
2. Agent 02: integrate the additive AI-3 contract and explicit account-sync UI. Progress events are optional; existing AI delta/tool/source handling remains compatible. Acceptance criteria are recorded in `CODELY_INTEGRATION_CONTRACTS.md`.
3. Agent 02: add Agent Pack review/download only after Creator uses an approved production Smart Block registry. Show frontend-only and hosted-function limitations before download; current local Creator blocks with `resourceId: null` are intentionally ineligible and there is no download API yet.
4. Agent 01: move hosted-AI allowances to durable production storage only after the subscription/retention policy and deployment topology are approved; current counters are intentionally in-memory development safeguards.

## Known blockers

- Agent 03's reported branch, commit and transfer artifacts are not present locally or in fetched Git refs.
- No owner AI provider key is configured, so live-provider evaluation remains blocked.
- Agent Pack generation is implemented for validated standalone projects, but no user-facing integration exists and unsupported frameworks remain rejected.
- Complete-project WordPress, GoHighLevel and Systeme.io adapters are not implemented or verified.
