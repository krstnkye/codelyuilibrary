# Codely product experience master report (Claude 02)

Date: 2026-12-20 · Reviewed revision: `9cc93dc39f4a90b2b9398845d816ee56ddb7eea2` (`codex/unified-rehearsal-next`) · Fix branch: `claude/claude02-product-experience` @ `055bda6` · Production: **HOLD**

## Revision baseline (Workstream 0)
- Newest refs on GitHub at intake: `qa/agent03-unified-acceptance-9cc93dc` c373fc7 (QA docs on 9cc93dc), `codex/beta-readiness-evidence` 9fd5397 (Codex 02 docs on 9cc93dc), `codex/local-provisional-integration-8080` dbb15f6 (cd15f51 + 6 shared fixes; does **not** contain 9cc93dc’s overlap component repairs).
- Application code reviewed = 9cc93dc. The 9cc93dc ↔ dbb15f6 diff touches no homepage layout. dbb15f6 adds the auth retry-control fix (DEF-013), canonical rid(), code-tab relationships, command-menu and focus-ring fixes that Codex 03 lists as open.
- Inputs read: `CODELY_MASTER_INTEGRATION_REGISTER.md`, `CODELY_REMAINING_DEFECT_REGISTER.md`, `CODELY_BETA_TECHNICAL_READINESS.md`, `CODELY_NEXT_SESSION_RESUME.md` (9fd5397), Codex 03 `CODELY_UNIFIED_RELEASE_ACCEPTANCE_9cc93dc.md` and `CODELY_OUTSTANDING_DEFECTS_9cc93dc.md` (c373fc7), `CODELY_FEATURE_MATRIX.md`, `CODELY_LOCAL_PROVISIONAL_INTEGRATION.md` (dbb15f6), and previous Claude 02 work from project memory (Prompt Lab 9ef0c79, UI port a021912/4dc2671, pricing removal 33614d2, About page).
- Claude 01 creative stabilization (Phase 11/11.1) is integrated semantically per the register. Its remaining recipe defects stay with Claude 01 (Codex 03 list).

## Headline findings
1. The core journey works end to end. No P0 product-experience blocker.
2. **P1 (6):** pricing page and “Free” claims contradict the subscription-only model (PX-01) · Copy after customizing copies uncustomized HTML (PX-02) · Ask chat ignores the open component (PX-03) · five names for two AI surfaces (PX-04) · 44-item sidebar with duplicate destinations (PX-05) · Midnight theme drops lime (PX-06, founder decision).
3. Homepage matches every listed reference element. The topbar sits at y=0 at all 8 widths, and the gap the founder may mean is the 135 px hero padding (PX-21; needs the founder screenshot).
4. Admin sign-in lands on `#home`. The admin console is reached only deliberately.
5. Fixed by Claude 02 (pending Codex 03 acceptance): light-theme Ask AI label (PX-22), mobile FAB collapse (PX-15), oversized AI Studio and Dashboard icons (PX-23).

## Documents
| Workstream | Document |
|---|---|
| 0 | `CODELY_PRODUCT_CAPABILITY_MATRIX.md` |
| 1 | `CODELY_HOMEPAGE_VISUAL_ACCEPTANCE.md` |
| 2–3 | Capability matrix (module audit) · `CODELY_BEGINNER_USABILITY_REPORT.md` |
| 4 | `CODELY_PROFESSIONAL_WORKFLOW_AUDIT.md` |
| 5 | `CODELY_INFORMATION_ARCHITECTURE_REPORT.md` |
| 6 | `CODELY_CUSTOMIZATION_UX_REPORT.md` |
| 7 | `CODELY_AI_AND_MASCOT_EXPERIENCE.md` |
| 8 | `CODELY_VISUAL_CONSISTENCY_AUDIT.md` |
| 9 | `CODELY_RESPONSIVE_USABILITY_MATRIX.md` |
| 10 | Offline/error: below |
| 11 | About/trust: below |
| 12 | `CODELY_30_DAY_BETA_EXPERIENCE_PLAN.md`, `CODELY_BETA_TESTER_GUIDE.md`, `CODELY_BETA_FEEDBACK_TEMPLATES.md` |
| 13 | `CODELY_PRODUCT_IMPROVEMENT_REGISTER.md` |
| 14 | `CODELY_FINAL_PRODUCT_READINESS_REPORT.md` |
| Handoffs | `CODELY_CODEX01_HANDOFF.md`, `CODELY_CODEX02_HANDOFF.md`, `CODELY_CODEX03_ACCEPTANCE_HANDOFF.md` (Claude 02 section appended), `CODELY_CLAUDE02_CONTINUITY.md` |

## Workstream 10: offline and error experience
| Situation | Observed on 9cc93dc | Verdict |
|---|---|---|
| Network interrupted | Already-loaded components, previews and the AI demo still work. **No indicator** that the user is offline | PX-17 |
| AI provider unavailable | Persistent “Demo mode · no AI model connected” banner with a provider link | Clear |
| Search no results | “No components match” | Add suggestions (P3) |
| Sign-in failure | Specific, actionable error | Clear |
| Projects not saved / where saved | “On this device” note on Projects and Dashboard | Clear |
| Sign-out pending / throttled auth | Durable sign-out screen with Retry (Codex 03 accepted in isolation; DEF-013 race is Codex) | Not re-tested by Claude 02 |
| External fonts fail | Not tested (Codex 03: offline-font acceptance open) | — |
| Download fails | Not reproducible here | — |

## Workstream 11: About, brand trust and claims
- Founder identity: “Kristine Danan · Founder & Owner of Codely · Socials by Tine” is present and correct. Founder letter, mission, vision, values and ecosystem appear, with **honest status labels** (“Available now”, “Available with limits”, “Developer tooling”, “In development”).
- Inventory claim “2186 original components” matches `npm run check` (2,186 / 57).
- Framework claim “HTML, React, TypeScript, Next.js, Systeme.io” matches the export tabs. Tailwind appears in exports but is (correctly) not in the headline claim.
- AI claims: demo mode disclosed on AI Studio, chat and About.
- **Conflicts:** the Pricing page and homepage teaser (“Free while Codely grows”, Free/Pro/Team) and the per-component “Free” badge contradict the subscription-only model (PX-01).
- **Needs qualified legal review:** “free to use in personal and commercial projects” (pricing FAQ and every export README), and the data-locality and privacy wording on Projects/Settings. No certification or compliance claims were found.
- Beta status: not visible inside the app on 9cc93dc (the frozen beta has its own notice). Add a small “Beta” label when the 30-day beta is authorized.
- Founder acceptance of the About copy and portrait is still **pending** (from earlier sessions). Not claimed.

## Limitations of this review
- No human participants. No real screen reader, Firefox, Safari or physical devices. No live AI provider. No PostgreSQL.
- The founder’s reference screenshot was not available.
- Push to GitHub from this cloud session is impossible. Publication goes through the founder PC (see continuity).
