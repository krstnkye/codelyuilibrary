# Recovery and current state

Generated: planning stage. Update this file at every handover.

## State at generation

- Implemented: nothing beyond what the Codely export in `site/` contains (if present).
- Next item: first unticked entry in `IMPLEMENTATION_CHECKLIST.md`.

## Before you continue

1. Confirm you have the latest repository revision and note its commit hash here.
2. Run the site locally over HTTP (for a static site: `npx serve site` or `python3 -m http.server`).
3. Re-run the testing list and record which items pass today.

## Package contents

- `blueprint.json` — machine-readable plan (format `codely-project-blueprint` v1).
- `BLUEPRINT.md`, `IMPLEMENTATION_CHECKLIST.md`, `AGENTS.md`, `RECOVERY.md`.
- `site/` — only when a Codely Creator project was built: the Codely Agent Pack (source, `agent-pack.json`, its own README/AGENTS/PRD and quality findings).
