# Codely Continuous Contribution Integration Protocol

Status: active for frontend contribution recovery and publication. Authoritative release integration remains owned by Agent 01.

## Synchronization cycle

1. Fetch and prune the official `krstnkye/codelyuilibrary` remote.
2. Record the authoritative master, current contribution head, working-tree state and remote tracking state.
3. Inspect a contribution's full commit IDs, ancestry, changed files and handoff checksums before importing it.
4. Preserve independent history with cherry-picks where ancestry is compatible. For unrelated or experimental ancestry, import only reviewed commits or an ordered patch; never merge the unrelated history.
5. Resolve shared files semantically. Preserve both valid implementations and document excluded or blocked changes.
6. Run focused tests first, then the full automated, lint, repository and applicable browser gates.
7. Commit a coherent checkpoint, push it to a dedicated `codex/*` branch, and verify the remote hash.
8. Update `CODELY_AGENT_SYNC_LOG.md` and provide the exact checkpoint to Agent 03 for independent acceptance and Agent 01 for master integration.

## Required Claude handoff

An unpublished Claude contribution is importable only when an accessible handoff provides:

- a Git bundle or ordered format patches;
- `manifest.json` containing full base and head commits plus changed/new/deleted files;
- SHA-256 checksums for the bundle/patches and binary assets;
- test evidence and a concise technical handoff;
- new licensed assets that cannot be represented in a patch.

Exclude `.env`, credentials, tokens, private account/project data, `node_modules`, caches and unapproved founder photographs. The reported `/mnt/project-files/handoff/claude-strict-audit/claude-strict-audit.bundle` is not accessible from this Windows workspace as of 2026-12-14.

## Publication policy

- Validated integration branch: `codex/combined-frontend-integration`.
- Incomplete but safe work uses a clearly named recovery branch.
- No force-pushes and no direct writes to `main` or `codex/codely-master-recovery`.
- A pushed checkpoint is recoverable engineering evidence, not production release approval.
