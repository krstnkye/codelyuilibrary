# Advanced Vibe Coding Workflow

Goal: a user describes a project in plain language, then any coding agent can build and continue it accurately.

## Workflow

1. **Brief.** Scenario + idea + audience + goals + must-haves (blueprint brief, or a Client Workspace brief).
2. **Blueprint.** Structured plan with delivery status and real component IDs.
3. **Starting code.** Creator export when a kit covers the scenario; a starter kit for app shells; library components otherwise.
4. **Continuation package.** Planning layer from the Blueprint (`README.md`, `BLUEPRINT.md`, `blueprint.json`, `IMPLEMENTATION_CHECKLIST.md`, `AGENTS.md`, `RECOVERY.md`) plus, when a Creator project exists, the existing **Codex 01 Agent Pack** in `site/` (source, PRD, ARCHITECTURE, API, SECURITY, ACCESSIBILITY with Quality Engine findings, `agent-pack.json` with SHA-256 per file).
5. **Agent loop.** The agent works one checklist item at a time, ticks it only with evidence, updates RECOVERY.md at handover.

## What the package gives an agent

| Need | Where |
| --- | --- |
| Context-rich brief | BLUEPRINT.md: idea, audience, objectives, journeys |
| Component-aware instructions | Sitemap tables with component IDs and maturity level |
| Framework guidance | `framework` section: what Codely exports for that stack and what needs porting |
| Acceptance criteria | Per step in IMPLEMENTATION_CHECKLIST.md |
| Safe modification | AGENTS.md rules: tokens first, keep landmarks and heading levels, no fake success, no secrets |
| Recovery | RECOVERY.md: how to check state before changing anything |
| Design system | `site/design-tokens.css|json`, `site/DESIGN.md` when compiled |

## Provider neutrality and privacy

- Plain Markdown and JSON; no provider-specific syntax or tool calls.
- `agentPackage` refuses private keys, key/token/password assignments, provider-style keys, GitHub and AWS tokens, bearer tokens, database URLs with passwords, Luhn-valid card numbers, and `.env`/`.pem`/`id_rsa` files.
- Integrations list variable *names* to configure, never values.

## Next steps

- Expose the Agent Pack through a route and the Export dialog (PW-02), and add the Blueprint documents to it when the project has a blueprint.
- Unify the two secret scanners (`server/agent-pack.js` `secretLike` and `Blueprint.scanSecrets`, which also catches GitHub/AWS/bearer tokens, database URLs and card numbers).
- Let Ask Codely answer "what should I build next?" from the checklist rather than from free text.
- Starter kits already ship AGENTS.md in the same format.
