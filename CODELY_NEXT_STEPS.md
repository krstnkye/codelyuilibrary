# Codely next steps

Updated: 2026-12-11

## Stabilization gate

Agent 01 checkpoints A–E are implemented on `codex/agent01-ai-stabilization`. Do not begin AI-3 or another major backend expansion until the branch is reviewed and integrated.

## Next three priorities

1. Agent 03: reconcile its unavailable source package semantically against this branch, then rerun the combined test and browser suites. Do not replace either tree wholesale.
2. Agent 02: integrate the additive AI-3 contract and explicit account-sync UI. Progress events are optional; existing AI delta/tool/source handling remains compatible.
3. Agent 02: add Agent Pack review/download only for compiler-ready canonical projects. Show frontend-only and hosted-function limitations before download; do not enable it for current local Creator blocks with `resourceId: null`.
4. Agent 01: move hosted-AI allowances to durable production storage only after the subscription/retention policy and deployment topology are approved; current counters are intentionally in-memory development safeguards.

## Known blockers

- Agent 03's reported branch, commit and transfer artifacts are not present locally or in fetched Git refs.
- No owner AI provider key is configured, so live-provider evaluation remains blocked.
- Agent Pack generation is implemented for validated standalone projects, but no user-facing integration exists and unsupported frameworks remain rejected.
- Complete-project WordPress, GoHighLevel and Systeme.io adapters are not implemented or verified.
