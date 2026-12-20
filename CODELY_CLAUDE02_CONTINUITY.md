# Claude 02 continuity (product experience assignment)

Updated: 2026-12-20 · Thread: “Claude 02 master product experience audit”

## Exact state
- Reviewed candidate: `9cc93dc39f4a90b2b9398845d816ee56ddb7eea2` (`codex/unified-rehearsal-next`). Sibling: `dbb15f6` (`codex/local-provisional-integration-8080`).
- Claude 02 branch: `claude/claude02-product-experience`
  - `055bda6` fix(ux): FAB light-theme label, mobile FAB collapse, AI Studio + Dashboard icon sizing
  - next commit: docs (19 deliverables + `docs/product-experience/evidence/`)
- Publication: pushed from the founder PC (cloud sessions cannot push). If the remote branch is missing, use the bundle in the project files: `CODELY_HANDOFFS/CLAUDE_02/CODELY_CLAUDE02_PX_<sha>_on_9cc93dc.zip` (bundle + patches + docs + SHA256SUMS).

## Workstreams
| WS | Status |
|---|---|
| 0 Baseline + capability matrix | Done |
| 1 Homepage acceptance + admin landing | Done; **founder screenshot and sign-off pending** (PX-21) |
| 2 Module matrix | Done (capability matrix) |
| 3 Beginner | Done (heuristic) |
| 4 Professional / vibe | Done (heuristic) |
| 5 IA / search | Done; implementation routed |
| 6 Customization | Done; routed |
| 7 AI / mascot / audio | Done; live provider and audio approval open |
| 8 Visual | Done; 2 fixes shipped |
| 9 Responsive | Done (11 routes × 7 widths + admin) |
| 10 Offline / errors | Done (master report) |
| 11 About / trust | Done (master report); legal review flagged |
| 12 30-day beta | Plan + guide + templates done; no access changed |
| 13 Register | Done (PX-01…PX-28) |
| 14 Readiness | “Ready for controlled beta (product), subject to technical/independent acceptance”; HOLD |

## Resume instructions
```bash
git fetch origin claude/claude02-product-experience codex/unified-rehearsal-next
git worktree add ../c2 origin/claude/claude02-product-experience
cd ../c2 && npm ci
node docs/product-experience/evidence/scripts/serve.js "$PWD"   # synthetic accounts, port 8080, data in /tmp/cdata
node docs/product-experience/evidence/scripts/sweep.js home,components 1440 member   # scripts expect playwright from node_modules
```
Next actions:
1. Get the founder’s reference homepage screenshot, then re-measure and close PX-21.
2. Review Codex 02 PRs for PX-01…PX-05 against the register acceptance criteria.
3. Re-run the beginner journey on the next integrated candidate and update the register status.
4. When a live AI provider is configured, repeat Workstream 7.1 (streaming, cancel, retry, errors).
