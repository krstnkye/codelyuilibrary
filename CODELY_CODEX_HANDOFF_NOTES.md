# Codex agent handoff notes (Claude 02 → Codex 01, 02, 03)

Owner: Claude 02 (Product Experience and Beta Readiness Lead). Date: 2026-12-20. Production remains **HOLD**.

These notes coordinate the handoff from the beta readiness review to the three Codex agents. Claude 02 does not implement any of the changes below; it provides specifications, acceptance criteria and the consolidated register.

## Branch state

| Branch | HEAD | Base | Content |
|---|---|---|---|
| `origin/main` | `f31e527` | — | Agent protocol + tooling. 111 app commits behind the candidate |
| `claude/claude02-beta-readiness` | `1d53d9f` | `f31e527` | 11 docs: architecture, journey matrix, onboarding plan, workflow register, beta plan, tester guide, roadmap, 2050 audit, navigation decisions, navigation structure, acceptance criteria, improvement register, these handoff notes. Evidence in `docs/product-experience/beta-readiness/` |
| `claude/claude02-product-experience` | `0c1d0da` (docs) / `055bda6` (UI fixes) | `9cc93dc` | 19 product docs + 3 UI fixes (PX-15, PX-22, PX-23) |
| `codex/local-provisional-integration-8080` | `dbb15f6` | `9cc93dc` + 6 fixes | The founder review candidate |
| `beta/private-preview-7day` | `adbbfdc` | `a021912` | Beta mode + pricing removal. `server/beta.js` only here |
| `codex/beta-30-day-extension-prep` | `75b6eff` | — | Extended beta prep. `server/beta.js` also here |
| `claude/remove-pricing-page` | `33614d2` | — | Pricing page removal patch |

---

## Codex 01 — Integration / release / auth / beta infrastructure

### Priority actions

1. **PX-36 (P0): Port beta mode to the candidate.**
   `server/beta.js` exists only on `beta/private-preview-7day` (`adbbfdc`) and `codex/beta-30-day-extension-prep` (`75b6eff`). It must be ported to `dbb15f6` (or its successor) before the controlled beta can begin. The beta plan (`CODELY_CONTROLLED_BETA_PLAN.md`) requires entry gates E1–E7 that depend on beta mode functionality: invite-only synthetic testers, 7-day expiry, refused admin/signup paths, demo AI mode.

2. **PX-01 (P1): Integrate pricing removal.**
   Cherry-pick or merge the pricing removal patch from `claude/remove-pricing-page` (`33614d2`): `#pricing` → `#account` redirect, footer link removed, homepage pricing teaser removed. The per-component "Free" badge removal and licence text rewording need founder sign-off on the final wording.

3. **PX-15/22/23: Integrate Claude 02 UI fixes.**
   Cherry-pick `055bda6` from `claude/claude02-product-experience` onto the candidate. These are 3 small CSS fixes that apply cleanly:
   - PX-15: FAB label `<span>` for mobile icon-only mode
   - PX-22: Light-theme FAB colour
   - PX-23: AI Studio/Dashboard icon sizing

4. **Brand kits + Design Atlas storage unification (P2, later).**
   When the navigation merge (Decision 3 in `CODELY_NAVIGATION_DECISIONS.md`) is approved, coordinate with Codex 02 on a shared token format so "Save" in Design tokens writes to the Brand Kits store.

### Not Codex 01's responsibility

- Navigation restructuring (Codex 02)
- Chat context awareness (Codex 02)
- 2050 demos (Claude 01 or Codex 02)
- Product documentation (Claude 02)

---

## Codex 02 — Shared app / navigation / search / a11y / AI / creator

### Priority actions (P1, pre-beta)

| # | PX ID | Task | Spec document | Acceptance criteria |
|---|---|---|---|---|
| 1 | PX-29 | List Create sites in Projects and Dashboard | `CODELY_ACCEPTANCE_CRITERIA.md` §1 | 8 scenarios |
| 2 | PX-30 | Separate project objective from generated hero text | `CODELY_ACCEPTANCE_CRITERIA.md` §2 | 6 scenarios |
| 3 | PX-33 | Add project-specific README to Create export ZIP | `CODELY_ACCEPTANCE_CRITERIA.md` §3 | 8 scenarios |
| 4 | PX-03 + PX-34 | Context-aware Ask Codely chat | `CODELY_ACCEPTANCE_CRITERIA.md` §4 | 10 scenarios |
| 5 | PX-02 | Copy includes customized CSS (or discloses which file) | Register PX-02 | — |
| 6 | PX-04 | Unify AI naming to AI Studio (page) + Ask Codely (chat) | Architecture §4 naming rules | — |
| 7 | PX-40 | "Implementation brief" opens a prompt specific to the open component | Register PX-40 | — |
| 8 | PX-41 | Add a Create path to the homepage hero | Register PX-41 | — |

### Priority actions (P2, during beta)

| # | PX ID | Task |
|---|---|---|
| 1 | PX-05 | Navigation restructuring per `CODELY_NAVIGATION_STRUCTURE.md` (requires founder approval of 4 decisions) |
| 2 | PX-07 | True search count or "100+" |
| 3 | PX-08 | Auto-switch to "Best match" sort when query is active |
| 4 | PX-31 | Design-system select/export mismatch |
| 5 | PX-37 | Create toolbar clipping at 390 px |
| 6 | PX-35 (copy) | Update 2050 header comment and landing page copy to remove "live demos" claim |
| 7 | PX-42 | Rename "Compile prompt" to "Get build prompt" |
| 8 | PX-43 | Add Prompts/Learn links after 2050 prompt compilation |

### Specification documents to follow

- `CODELY_PRODUCT_EXPERIENCE_ARCHITECTURE.md` §4–5 (target architecture, hand-off table)
- `CODELY_NAVIGATION_DECISIONS.md` (4 founder decisions)
- `CODELY_NAVIGATION_STRUCTURE.md` (17-item sidebar with route mapping and redirect table)
- `CODELY_ACCEPTANCE_CRITERIA.md` (5 areas, 42 scenarios)
- `CODELY_ONBOARDING_PLAN.md` (5-step progressive onboarding)

### Not Codex 02's responsibility

- Beta mode infrastructure (Codex 01)
- Pricing removal integration (Codex 01)
- Product documentation (Claude 02)
- Independent acceptance testing (Codex 03)

---

## Codex 03 — Independent QA / acceptance testing

### What to test

1. **Beta entry gates E1–E7** (once Codex 01 ports beta mode):
   - E1: `npm run verify` passes on the candidate
   - E2: Beta mode isolates testers from admin/signup/founder paths
   - E3: PX-01 (pricing), PX-02 (copy), PX-34 (chat) are resolved
   - E4: PX-36 (beta mode) is functional
   - E5: 10 scenario walkthroughs (S1–S10 in `CODELY_CONTROLLED_BETA_PLAN.md`)
   - E6: Automated evidence (route sweep, search queries, export validation)
   - E7: Dry run with 1–2 internal accounts

2. **Acceptance criteria for the five priority areas** (`CODELY_ACCEPTANCE_CRITERIA.md`):
   - §1: Create + Projects integration (8 scenarios)
   - §2: Objective/content separation (6 scenarios)
   - §3: Project README (8 scenarios)
   - §4: Context-aware chat (10 scenarios)
   - §5: 2050 demos (11 scenarios, when implemented)

3. **Regression checks**:
   - All 46 routes load without console errors (use the route sweep script)
   - `npm test` (124+ unit tests)
   - `npm run check` (0 errors)
   - Export ZIP validation (HTML/React/Next files present, README present)

4. **Claude 02 fix verification**:
   - PX-15: FAB is 48×48 icon-only at 390 px with accessible name "Ask Codely AI"
   - PX-22: FAB label contrast ≥ 4.5:1 in light theme
   - PX-23: AI Studio and Dashboard icons are 20–22 px

### Evidence scripts

Located in `docs/product-experience/beta-readiness/evidence/scripts/`:
- `serve.js` — starts the app with synthetic accounts
- `sweep.js` — route sweep with screenshot and console error capture
- `w-create2.js`, `w-create3.js` — Create workflow walkthroughs
- `w-comp.js` — Component detail workflow
- `w-ws3.js` — Workspace workflow
- `w-ai2.js` — AI Studio workflow
- `w-mob.js` — Mobile viewport tests

### Test method disclosure

All testing to date has been automated (scripted headless Chrome walkthroughs by Claude 02) or simulated (persona-based heuristic evaluation). **No human tester has used Codely.** Codex 03's acceptance testing is the first independent verification.

---

## Synchronization protocol status

| Item | State | Detail |
|---|---|---|
| Branch pushed | Published | `claude/claude02-beta-readiness` at `1d53d9f` on GitHub (ls-remote verified) |
| `npm run verify` | Passed | lint ok, check 0 errors, unit 124/124, HTTP smoke passed |
| Task ownership claimed | Yes | `CODELY_TASK_OWNERSHIP.md` updated |
| Progress recorded | Yes | `CODELY_PROGRESS.md` updated |
| Handoff bundle | Available | `/mnt/project-files/CODELY_HANDOFFS/CLAUDE_02/BETA_READINESS_1d53d9f/` |
| PR to main | Pending | Next commit will include these follow-up deliverables |
| Integration state | For review | No implementation; docs and specs only |
| Production | HOLD | No deployment, no external tester access |
