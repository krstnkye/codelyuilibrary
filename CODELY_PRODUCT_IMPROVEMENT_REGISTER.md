# Codely product improvement register (Claude 02)

Reviewed revisions: `9cc93dc` (`codex/unified-rehearsal-next`) and `dbb15f6` (`codex/local-provisional-integration-8080`, the founder review candidate = `9cc93dc` + six shared fixes). `origin/main` (`f31e527`) is 111 application commits behind these candidates.
Claude 02 fix branch: `claude/claude02-product-experience` commit `055bda6` on `9cc93dc` (3 UI fixes: PX-15, PX-22, PX-23).
Claude 02 beta readiness branch: `claude/claude02-beta-readiness` commit `1d53d9f` on `f31e527` (docs only).
Method: heuristic walkthroughs in headless Chromium at 1440×900 and 390×844, using synthetic local accounts in a throwaway data folder. **No human participants were tested.** Evidence: `docs/product-experience/evidence/` and `docs/product-experience/beta-readiness/evidence/`.

Priority key: P0 blocks an essential journey · P1 significant · P2 moderate · P3 polish · FE future enhancement.
Status key: OPEN · FIXED-PENDING (Claude 02 commit, awaiting acceptance) · ROUTED (owner named) · NEEDS-FOUNDER · VERIFIED-FIXED · PROPOSED.

## Register

| ID | Pri | Module | Summary | Observed revision | Status | Owner | Founder? |
|---|---|---|---|---|---|---|---|
| PX-01 | P1 | Pricing / trust | `#pricing` renders Free/Pro/Team tiers and every component has a "Free" badge, contradicting the subscription-only founder rule | 9cc93dc, dbb15f6 | ROUTED | Codex 01 (integrate 33614d2) + Codex 02 (routes) | Yes (licence text) |
| PX-02 | P1 | Component export | Copy copies only the active file tab (default `index.html`). Customized CSS is in `style.css`, so the clipboard holds unchanged code | 9cc93dc, dbb15f6 | ROUTED | Codex 02 | No |
| PX-03 | P1 | Ask AI chat | Chat ignores page context. On a component page, it lists unrelated recipes instead of pointing to Customize or the platform guide | 9cc93dc, dbb15f6 | ROUTED | Codex 02 | No |
| PX-04 | P1 | AI naming | Five names for two surfaces (AI Studio, Ask Codely, Codely AI, Ask AI, Ask Codely to modify) | 9cc93dc, dbb15f6 | ROUTED | Claude 02 (spec) → Codex 02 | No |
| PX-05 | P1 | Navigation IA | 44 sidebar items in 6 groups. Extensive duplication | 9cc93dc, dbb15f6 | ROUTED | Codex 02 + Claude 02 (IA spec) | Yes |
| PX-06 | P1 | Themes / brand | Midnight theme swaps lime primary for blue | 9cc93dc, dbb15f6 | NEEDS-FOUNDER | Codex 02 | Yes |
| PX-07 | P2 | Search | Result count capped at "100 matching" (not the true total) | 9cc93dc, dbb15f6 | ROUTED | Codex 02 | No |
| PX-08 | P2 | Search | Sort stays "Featured" with a query active (should be "Best match") | 9cc93dc, dbb15f6 | ROUTED | Codex 02 | No |
| PX-09 | P2 | Search | Intent queries return irrelevant top results | 9cc93dc, dbb15f6 | ROUTED | Codex 02 | No |
| PX-10 | P2 | Customize | Colour controls show raw hex instead of role names | 9cc93dc, dbb15f6 | ROUTED | Codex 02 | No |
| PX-11 | P2 | Export | Tailwind export keeps original values after customization | 9cc93dc, dbb15f6 | ROUTED | Codex 02 | No |
| PX-12 | P2 | Customize / motion | No explanation when motion controls don't appear for JS-timer components | 9cc93dc, dbb15f6 | ROUTED | Codex 02 | No |
| PX-13 | P2 | First use | Blocking "boot sequence" intro on first sign-in | 9cc93dc, dbb15f6 | NEEDS-FOUNDER | Codex 02 | Yes |
| PX-14 | P2 | Mobile | Action buttons push preview below fold at 320–390 px | 9cc93dc, dbb15f6 | ROUTED | Codex 02 | No |
| PX-15 | P2 | FAB, mobile | FAB pill label covered card tags. Label span was missing | 9cc93dc | FIXED-PENDING | Claude 02 (055bda6) | No |
| PX-16 | P2 | Admin, mobile | Horizontal overflow at 390 px (table 579 px) | 9cc93dc, dbb15f6 | ROUTED | Codex 02 | No |
| PX-17 | P2 | Offline | No offline indicator | 9cc93dc, dbb15f6 | ROUTED | Codex 02 | No |
| PX-18 | P2 | Design Atlas, Reference Studio | Legacy flat visual style doesn't match the shared page header | 9cc93dc, dbb15f6 | ROUTED | Codex 02 | No |
| PX-19 | P2 | Codely 2050 | Experience rows lack thumbnails or concept labels | 9cc93dc, dbb15f6 | ROUTED | Claude 01 / Codex 02 | No |
| PX-20 | P2 | Screen reader | Generic "Page loaded" announcement on 6 routes | 9cc93dc, dbb15f6 | ROUTED | Codex 02 | No |
| PX-21 | P2 | Homepage | Hero padding gap below topbar. Founder reference screenshot needed | 9cc93dc, dbb15f6 | NEEDS-FOUNDER | Codex 02 | Yes |
| PX-22 | P2 | Light theme | FAB label invisible (dark on dark) | 9cc93dc | FIXED-PENDING | Claude 02 (055bda6) | No |
| PX-23 | P2 | AI Studio, Dashboard | Oversized SVG icons filling tiles | 9cc93dc | FIXED-PENDING | Claude 02 (055bda6) | No |
| PX-24 | P3 | Search | Stale query text persists on route change | 9cc93dc, dbb15f6 | ROUTED | Codex 02 | No |
| PX-25 | P3 | Ask AI chat | First message scrolled mid-way on open | 9cc93dc, dbb15f6 | ROUTED | Codex 02 | No |
| PX-26 | P3 | Customize | No disclosure of what is not customizable | 9cc93dc, dbb15f6 | ROUTED | Codex 02 | No |
| PX-27 | FE | Onboarding | No "start here" path for non-coders | 9cc93dc, dbb15f6 | PROPOSED | Codex 02 / Claude 02 | No |
| PX-28 | FE | Professional client | `core/client-workspace.js` exists but no UI loads it | 9cc93dc, dbb15f6 | DISCLOSED | Codex 01 | No |
| PX-29 | P1 | Create / Projects | Create sites don't appear in Projects or Dashboard | dbb15f6 | OPEN | Codex 02 | No |
| PX-30 | P1 | Create | Project objective printed as the generated site's hero heading | dbb15f6 | OPEN | Codex 02 | No |
| PX-31 | P2 | Create / design system | Design-system select shows "Modern SaaS" while the brand kit and export use "Organic" | dbb15f6 | OPEN | Codex 02 | No |
| PX-32 | P2 | Create | False "Unsaved work recovered" banner on fresh project (reproduce first) | dbb15f6 | OPEN | Codex 02 | No |
| PX-33 | P1 | Create / export | No README in the Create export ZIP | dbb15f6 | OPEN | Codex 02 | No |
| PX-34 | P1 | Ask AI chat | Chat gives Classic UI steps (references Code Library, Explorer) | dbb15f6 | OPEN | Codex 02 | No |
| PX-35 | P1 (copy) / P3 (demos) | Codely 2050 | All 36 experiences are "Prompt only". Header says "live demos" but none exist | dbb15f6 | OPEN | Codex 02 (copy) · Claude 01 (demos) | No |
| PX-36 | P0 | Beta infrastructure | Beta mode (`server/beta.js`) absent from dbb15f6 and main. Required for controlled beta | dbb15f6, f31e527 | OPEN | Codex 01 | No |
| PX-37 | P2 | Mobile | Create toolbar clipped at 390 px | dbb15f6 | OPEN | Codex 02 | No |
| PX-38 | P2 | Dashboard | No dashboard kit (empty brand kit section) | dbb15f6 | OPEN | Codex 02 | No |
| PX-39 | P3 | UI copy | "1 item / 1 items" (pluralization bug) | dbb15f6 | OPEN | Codex 02 | No |
| PX-40 | P1 | Prompts | "Implementation brief" on a component opens a "build new component" prompt, not a brief for the open component | dbb15f6 | OPEN | Codex 02 | No |
| PX-41 | P1 | Homepage | Home hero has no path to Create — only Components, Playground and Prompts | dbb15f6 | OPEN | Codex 02 | No |
| PX-42 | P2 | Codely 2050 | "Compile prompt" label is opaque to non-technical users. Should be "Get build prompt" | dbb15f6 | OPEN | Codex 02 | No |
| PX-43 | P2 | Codely 2050 | No connection from 2050 to Prompts library or Platform guides after compiling | dbb15f6 | OPEN | Codex 02 | No |
| PX-44 | P2 | Codely 2050 | Customization options produce no visual preview of changes | dbb15f6 | OPEN | Codex 02 | No |

## Summary by priority

| Priority | Count | IDs |
|---|---|---|
| P0 | 1 | PX-36 |
| P1 | 11 | PX-01, PX-02, PX-03, PX-04, PX-05, PX-29, PX-30, PX-33, PX-34, PX-40, PX-41 |
| P1 (copy) | 1 | PX-35 |
| P2 | 21 | PX-07–PX-14, PX-16–PX-21, PX-31, PX-32, PX-37, PX-38, PX-42, PX-43, PX-44 |
| P3 | 4 | PX-24, PX-25, PX-26, PX-39 |
| P3 (demos) | 1 | PX-35 |
| FE | 1 | PX-27 |
| Disclosed | 1 | PX-28 |
| **Total** | **44** | |

## Summary by status

| Status | Count | IDs |
|---|---|---|
| OPEN | 19 | PX-29–PX-44 |
| ROUTED | 16 | PX-01–PX-05, PX-07–PX-12, PX-14, PX-16–PX-18, PX-20, PX-24–PX-26 |
| FIXED-PENDING | 3 | PX-15, PX-22, PX-23 |
| NEEDS-FOUNDER | 4 | PX-06, PX-13, PX-21 (also ROUTED), PX-05 (also ROUTED) |
| PROPOSED | 1 | PX-27 |
| DISCLOSED | 1 | PX-28 |

## Fix status of Claude 02 patches (055bda6)

PX-15, PX-22 and PX-23 are fixed on `claude/claude02-product-experience` commit `055bda6` (on `9cc93dc`). These patches cherry-pick cleanly onto `dbb15f6`. They are **not** in `origin/main` or the beta-readiness branch. Integration path: Codex 01 cherry-picks `055bda6` onto the candidate.
