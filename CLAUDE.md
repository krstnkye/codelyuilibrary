# Codely: notes for Claude Code

Read `AGENTS.md` and the canonical [`docs/AGENT_PROTOCOL.md`](docs/AGENT_PROTOCOL.md) first. Both apply to Claude Code. The canonical protocol governs synchronization, task claims, validation, publication, protected-branch integration, localhost evidence and handover.

When another coding agent is active, also read the five `CODELY_*` coordination records named in `AGENTS.md` before choosing work or editing shared files.

The two rules people most often miss:

- **Run the app on port 8080.** Use `npm start`, which serves http://localhost:8080. Never move it to another port: if 8080 is busy, stop whatever is using it. The desktop preview reads `.claude/launch.json`, which pins port 8080 with `autoPort: false`.
- **Publish finished checkpoints right away.** Push a named contribution branch, verify its remote hash and use the authorized protected-main integration workflow. Never bypass branch protection or report main integration before remote verification. The owner switches between accounts and devices when usage limits are reached, so GitHub is the only shared copy of published work.
