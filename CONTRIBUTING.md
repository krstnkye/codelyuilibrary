# Contributing to Codely

All contributors and coding agents must follow [`docs/AGENT_PROTOCOL.md`](docs/AGENT_PROTOCOL.md) and the repository rules in [`AGENTS.md`](AGENTS.md). The canonical protocol defines synchronization, ownership, validation, publication, localhost evidence and handover requirements.

## Standard contribution cycle

1. Inspect the repository and read the coordination records.
2. Claim the task and shared files in `CODELY_TASK_OWNERSHIP.md`.
3. Create a named branch or isolated worktree and run `npm run sync` followed by `npm run doctor`.
4. Implement the smallest coherent change without overwriting other work.
5. Run `npm run verify`; add `npm run verify:e2e` and domain-specific checks when applicable.
6. Commit, push the contribution branch, verify its remote hash and update the progress/handoff records.
7. Integrate through branch protection and authorized review. Do not force-push or claim main integration before it is remotely verifiable.

Never commit `.env`, `.data`, account stores, tokens, private uploads, backups, founder records or customer data. Never run destructive migrations or stop another workspace's server as part of synchronization.

The application uses Node.js 20+, the committed `package-lock.json`, `npm ci` and the fixed development URL `http://localhost:8080`.
