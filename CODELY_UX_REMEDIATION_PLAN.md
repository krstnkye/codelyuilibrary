# Codely UX remediation plan

Date: 2026-12-13. Owners: **C2** Claude 2 (design, components), **X1** Codex/Agent 01 (backend, schema, integration), **X2** Codex/Agent 02 (functional frontend), **X3** Codex/Agent 03 (independent QA).

## Done in this branch

| ID | Item | Commit |
|---|---|---|
| R-1 | Header search overlap, duplicate top nav, duplicate sidebar toggle, preferences icon, account chip truncation | `002c28d` |
| R-2 | Sidebar regroup with My Account; collapsible guides and older tools; stale active states | `002c28d` |
| R-3 | Code Checker and Code Doctor: honest results, bigger editors, two-column layout, copy | `002c28d` |
| R-4 | Six flagged reduced-motion components | `9e8fa9a` |
| R-5 | Homepage: nine featured resources (3 x 3) | `33ae00e` |
| R-M | 280 validated components; 268 CSS-motion fallbacks | `f28aaf0`, `1e8d20b` |

## Next, in priority order

| ID | Item | Owner | Depends on | Acceptance |
|---|---|---|---|---|
| R-6 | Replace boot intro on repeat visits with a 4-choice Start panel (Build a page, Find a component, Fix my code, Learn) | C2 design, X2 wiring | none | First-time user reaches a component or the Playground in one click; respects reduced motion; dismissible |
| R-7 | Accessibility Check: preview at least 50 % width, findings as Problem / Why / Fix / Manual check, "Copy fix prompt" | C2 + X2 | none | At 1280 px preview ≥ 560 px wide; copied prompt lists each finding with selector |
| R-8 | AI Studio: input first, modes as segmented control, 6 starter prompts, result labels (Model / Library / Unavailable) | C2 + X2; provider X1 | X1 provider status API | No result shows without its origin label; provider outage shows a clear unavailable state |
| R-9 | Code Doctor "Other" issue with description field | X2 | none | Field appears only for Other; included in the report |
| R-10 | Merge Checker and Doctor into tabs | `62b532a` | | One "Code Check & Fix" page; `#checker` → Check tab, `#doctor` → Fix tab |
| R-11 | Dashboard: one Continue card, compact counts, quick actions, real onboarding progress | C2 + X2 | X1 account summaries for synced data | Zero values read as "not started", not as broken |
| R-12 | Projects: explain local-only saving, save status, export discovery, conflict states from Project Core | C2 + X2 | X1 Project Core freeze | Never says "synced" unless the server confirms |
| R-13 | Brand Kits: 8 original presets, sections, shared font picker | C2 presets, X2 font catalog | X2 catalog | Applying a preset updates previews; custom font upload only via approved asset contract |
| R-14 | Learn: Start here track, Build with Codely track, FAQ | C2 content | none | Every lesson has real content and a runnable example or a link to a real tool |
| R-15 | Templates: 12 more original page templates and 6 coherent packs | C2 | Factory template schema | See expansion plan |
| R-16 | Animations defined by explicit `kind` tag | X1 schema, X2 filter | none | A static card with a decorative pulse no longer appears under Animations |
| R-17 | Remaining 40 JS-motion records (scroll reveals first) | C2, X3 accepts | none | X3 motion audit 0 open |
| R-18 | Lazy-load recipe files by category instead of all up front | X1/X2 | runtime-loader | First load transfers < 50 % of current recipe bytes |
| R-19 | Retire legacy `#library`, `#explore`, `#brand` behind redirects (founder approval) | X2 | R-16 filters | Old links land on the equivalent page |
| R-20 | Legacy pages restyled with platform tokens | C2 | none | No raw hex in legacy page chrome |
