# Codely next-session resume

## Durable starting point

- Documentation branch: `codex/beta-readiness-evidence`
- Base application candidate: `9cc93dc39f4a90b2b9398845d816ee56ddb7eea2`
- Release: **HOLD**
- Runtime inventory expected: 2,186 component IDs / 57 categories
- Workstream 0: source/evidence reconciliation complete for this branch
- Workstream 1: accessibility engineering disposition documented; independent acceptance remains open

## First commands

```powershell
git fetch --all --prune
git status --short --branch
git log -1 --oneline
npm ci
npm test
npm run lint
npm run check
```

Then read `CODELY_REMAINING_DEFECT_REGISTER.md`, `CODELY_ACCESSIBILITY_ACCEPTANCE_MATRIX.md`, `CODELY_CODEX01_INTEGRATION_HANDOFF.md`, `CODELY_CODEX03_ACCEPTANCE_HANDOFF.md` and the latest `CODELY_MASTER_INTEGRATION_REGISTER.md`.

## Exact continuation

1. Publish and remotely verify the documentation checkpoint.
2. Codex 01 reviews the confirmed auth retry-control detachment and semantically ports the narrow `dbb15f6` fix without importing its local launchers.
3. Codex 01 semantically integrates the documentation only after comparing newer register facts.
4. Codex 03 independently executes all 34 auth assertions and the remaining acceptance handoff on the exact integration SHA.
5. Obtain the exact 22-component overlap selection and 986-component matrix; do not infer either.
6. Continue remaining workstreams only after their complete definitions are supplied. The current user message began at the deliverables list, so unprovided workstream definitions must not be invented.

Safety: main, protected branches, founder data, frozen beta and production remain unchanged. The recovery draft remains unpublished.
