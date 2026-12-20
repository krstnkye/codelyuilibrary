# Codely product improvement roadmap

Owner: Claude 02. Basis: the product as it runs at `dbb15f6`, re-checked in this review, plus the earlier register (PX-01…PX-28, `0c1d0da`) and Codex 03's outstanding defects at `9cc93dc`. Production remains **HOLD**. Engineering defects stay in the engineering registers and are referenced here only where they gate the beta.

**Rule for this roadmap:** no new modules or catalogue expansion until P0 and P1 are closed. Every P1 item fixes, connects or renames something that already exists.

Priority scale: **P0** beta blocker · **P1** essential beta improvement (before or during the Cohort 1 fix window) · **P2** post-beta · **P3** long-term opportunity.

## P0: Beta blockers

| ID | Item | Why it blocks | Owner | Done when |
|---|---|---|---|---|
| PX-36 | Beta mode (invite-only testers, expiry, admin/sign-up closed, demo AI, no founder data) on the beta candidate | Without it there is no safe way to give 7 people access to `dbb15f6` | Codex 01 → Codex 03 | `server/beta.js` behaviour accepted on the exact beta revision |
| ENG | Auth retry race (DEF-013) and any engineering P0 in `CODELY_BETA_TECHNICAL_READINESS.md` | Sign-in must be reliable for first impressions | Codex 01/02 → Codex 03 | `e2e:auth` passes on the beta revision |
| BETA-E6 | Pause/rollback rehearsal | The plan's pause criteria need a working switch | Codex 01 | Rehearsed once with synthetic testers |

No product-experience defect on its own blocks the beta. The three P1 trust items below are **entry criteria** (E3) because they mislead or lose work on day 1.

## P1: Essential beta improvements

### Must be fixed before the first invitation (entry criterion E3)
| ID | Item | Owner |
|---|---|---|
| PX-01 | Remove the pricing page, Home pricing teaser and "Free" badges (patch `33614d2` exists). Founder or legal approves licence wording | Codex 01/02 · founder |
| PX-02 | Copy after customizing gives the customized code ("Copy all files", or switch to the changed file) | Codex 02 |
| PX-34 | Chat no longer gives Classic UI instructions ("Code Library", "Use", "drawer") | Codex 02 · copy Claude 02 |

### Fix during the Cohort 1 fix window (or before, if time allows)
| ID | Item | Owner |
|---|---|---|
| PX-13 | Non-blocking first-run intro (onboarding Step 0) | Codex 02 · founder |
| PX-41 | Home hero path "Start a website or funnel" | Codex 02 |
| PX-29 | Create sites listed in Projects and Dashboard | Codex 02 |
| PX-30 | Create "Primary objective" no longer printed as hero copy | Codex 02 |
| PX-33 | README in the Create export (preview, publish, hand to AI agent) | Codex 02 · copy Claude 02 |
| PX-40 | "Integrate this component" brief as the default for the Implementation brief, renamed "Brief for an AI coding tool" | Claude 02 · Codex 02 |
| PX-35 (copy) | 2050 framed as "blueprints for AI coding agents". "Compile prompt" → "Get build prompt" | Claude 02 → Codex 02 |
| PX-03 | Chat uses page context (component, Create, 2050) | Codex 02 |
| PX-04 | Two AI names: AI Studio (page), Ask Codely (chat) | Codex 02 |
| PX-23, PX-15, PX-22 | Integrate the existing fix `055bda6` (AI Studio and Dashboard icons, mobile and light-theme FAB) | Codex 01 (integration) → Codex 03 |
| Guides | Two Learn lessons: "Use Codely with your AI coding tool" and "Publish a site you built in Create" | Claude 02 |
| Copy | Jargon rewrites (register §4: "canonical", "account copy", "Approved resource", "isolated live preview") | Claude 02 → Codex 02 |
| Onboarding | Purpose card and start-here checklist (onboarding Steps 1–2) | Codex 02 · copy Claude 02 |

## P2: Post-beta improvements

| Theme | Items |
|---|---|
| Navigation consolidation | PX-05 target sidebar (44 → about 17 + More tools). Studio + Unified Studio merged. Motion tabs. One Code check page. Platform guides page. Classic browsers under More tools. Needs founder decisions (architecture doc §4) |
| Search | PX-07 true counts, PX-08 Best match with a query, PX-09 synonyms and intent ranking |
| Customization | PX-10 colour role names, PX-11 Tailwind parity or disclosure, PX-12 JS-timer note, PX-26 what Customize changes |
| Create | PX-31 design-system select, PX-32 false recovery banner (reproduce first), PX-37 390 px toolbar, PX-38 dashboard kit or "assemble into page", brand kit as a Create design system |
| Token systems | Brand kits and Design Atlas share one store. Atlas renamed "Design tokens" |
| Mobile and a11y | PX-14 component actions on mobile, PX-16 admin overflow, PX-20 named route announcements, PX-25 chat scroll, Codex 03 open accessibility items |
| Offline | PX-17 offline status chip |
| Hand-offs | Workflow Pack / Atlas → "Save as brand kit". Templates → Create guidance. Component → "Insert into a Create page" |
| Polish | PX-18 Atlas/Reference visual parity, PX-19 2050 row previews, PX-24 stale header search, PX-39 plural count |

## P3: Long-term opportunities (only after workflows are stable)

| Opportunity | Precondition |
|---|---|
| Cross-device sync and accounts-backed projects (PostgreSQL foundation exists, not activated) | Codex 01 data migration plan and backup drill |
| Client workspaces and agency features (`core/client-workspace.js` has no UI) | Sync, sharing permissions, security review |
| Agent Packs / Codely Blueprint / MCP for AI agents | The P1 brief and README hand-offs proven with beta vibe coders |
| Live Codely 2050 demos (the earlier WebGL demos aren't in this line) | Performance and reduced-motion acceptance |
| Connected AI provider | Provider evaluation (DEF-009), cost and abuse controls, privacy notice |
| Hosted form submissions for Create funnels | Backend, spam protection, data processing terms |
| Design inspiration library (the master-spec "Design Atlas") | Content rights and curation process |

## Sequencing

```
P0 (Codex 01/03) ──► E3 trust fixes (PX-01, PX-02, PX-34) ──► Dry run ──► Cohort 1 (7 days)
                                                                              │
                     P1 fix window (Codex 02, Claude 02 copy, Codex 03 accepts) ◄┘
                                                                              │
                                                        Phase 2 (optional) ──► Release acceptance
                                                                              │
                                                     P2 navigation consolidation (founder decisions)
```

Founder decisions needed (none of them block P0): the terminal intro (PX-13), Midnight theme lime (PX-06), the four merges marked "Founder decision" in the architecture doc, beta duration and cohort, and the licence wording.
