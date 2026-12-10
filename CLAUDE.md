# Codely: notes for Claude Code

Read `AGENTS.md` first. It holds the rules for this repository, and they apply to Claude Code too.

When another coding agent is active, also read the five `CODELY_*` coordination records named in `AGENTS.md` before choosing work or editing shared files.

The two rules people most often miss:

- **Run the app on port 8080.** Use `npm start`, which serves http://localhost:8080. Never move it to another port: if 8080 is busy, stop whatever is using it. The desktop preview reads `.claude/launch.json`, which pins port 8080 with `autoPort: false`.
- **Commit and push finished work to `main` right away.** The owner switches between accounts and devices when usage limits are reached, so GitHub is the only shared copy of the work.
