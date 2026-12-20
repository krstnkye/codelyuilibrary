# Beta readiness evidence (Claude 02, 2026-12-20)

Evidence type: **AUTOMATED walkthrough** (scripted headless Chrome) plus Claude 02 heuristic review. No human participants.

- Revision served: `dbb15f6` (`codex/local-provisional-integration-8080`), checked out as a worktree.
- Server: `scripts/serve.js <worktree>` starts the app on `127.0.0.1:8080` with a throwaway `CODELY_DATA_DIR` and two synthetic accounts (`member-ux@example.com`, `admin-ux@example.com`). No provider keys, so AI runs in demo mode.
- Scripts (`scripts/`) expect Playwright at `<worktree>/node_modules/playwright` and Chrome at `/usr/bin/google-chrome`. `lib.js` signs in and sets `codely-intro-seen` so later runs skip the intro. Edit the paths at the top to replay.
- `data/route-sweep-dbb15f6.json`: heading, lead text, empty states, live-region text and console errors for all 46 navigation routes at 1440×900 (0 console errors).
- `data/nav-dbb15f6.json`: every navigation link (sidebar, topbar, footer) at 1440.
- Screenshots are referenced by finding ID in `CODELY_WORKFLOW_READINESS_REGISTER.md`.
