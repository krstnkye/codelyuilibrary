# Contributing to Codely

Read the [canonical development protocol](docs/AGENT_PROTOCOL.md), [architecture and setup](README.md) and [repository implementation rules](AGENTS.md). Use Node.js 20 or later, npm with the checked-in lockfile, and Git with access to the authorized `origin`.

Use a separate task branch or worktree. Run `npm run doctor` to inspect the workspace, `npm run sync` to update it safely, and `npm run verify` before publishing. Use `npm run dev:sync` for an isolated local preview. For changes that affect browser behavior, install Playwright Chromium and run `npm run verify -- --browser`.

Submit a pull request to `main` with the task scope, actual validation evidence, rollout considerations and any blocked gates. Use the [progress tracker](CODELY_PROGRESS.md) and [task ownership register](CODELY_TASK_OWNERSHIP.md) for coordination.
