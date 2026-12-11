# Codely next steps

Updated: 2026-12-11

## Stabilization gate

Agent 01 checkpoints A–E are implemented on `codex/agent01-ai-stabilization`. Do not begin AI-3 or another major backend expansion until the branch is reviewed and integrated.

## Next three priorities

1. Agent 03: reconcile its unavailable source package semantically against this branch, then rerun the combined test and browser suites. Do not replace either tree wholesale.
2. Agent 02: integrate an explicit account-sync UI against `core/project-sync.js`, including opt-in upload, revision-conflict review, local-draft preservation and account-switch recovery.
3. Agent 01: move hosted-AI allowances to durable production storage only after the subscription/retention policy and deployment topology are approved; current counters are intentionally in-memory development safeguards.

## Known blockers

- Agent 03's reported branch, commit and transfer artifacts are not present locally or in fetched Git refs.
- No owner AI provider key is configured, so live-provider evaluation remains blocked.
- Agent Packs remain a documented contract request, not a complete contractual package generator.
- Complete-project WordPress, GoHighLevel and Systeme.io adapters are not implemented or verified.
