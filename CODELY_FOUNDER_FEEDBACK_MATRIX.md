# Founder feedback matrix

| # | Founder request | Status | Owner | Commit | Acceptance criteria |
|---|---|---|---|---|---|
| 1 | Search icon overlaps Ctrl+K in the header | **Done** | Claude 2 | `002c28d` | At 1024–1920 px the icon, text and hint never overlap; at ≤ 560 px search is a 44 px button |
| 2 | My Account in the member sidebar | **Done** | Claude 2 | `002c28d` | "My Account" under Workspace, active state on `#account` |
| 3 | Navigation too large / repetitive | **Done (first pass)**; consolidations need approval | Claude 2, Agent 02 | `002c28d` | Every route still reachable; secondary items collapsed; see IA review |
| 4 | Nine featured resources on the homepage | **Done** | Claude 2 | `33ae00e` | 3 x 3 grid of real, distinct components with live previews |
| 5 | Code Doctor / Checker input areas too small | **Done** | Claude 2 | `002c28d` | Code editor ≥ 380 px tall at desktop; results beside input |
| 6 | Code Doctor "Other" issue with description field | Open | Agent 02 | | Description field appears only for Other and is used in the report |
| 7 | Do Checker and Doctor differ? | **Done** — merged into "Code Check & Fix" with Check/Fix tabs | Claude 2 | `62b532a` | `#checker` and `#doctor` both still work |
| 8 | Components vs Animations distinction | **Answered**: Animations = any recipe with `@keyframes`; explicit `kind` tag proposed | Agent 01, Agent 02 | IA review | Static components no longer listed as Animations |
| 9 | Platforms section justified? | **Answered**: manual guides only; moved under Learn | Claude 2 | `002c28d` | Labelled "Manual guide" everywhere, including homepage logos (open) |
| 10 | Brand Kit redesign with premade kits and font picker | **Done (presets)**; font catalogue open | Claude 2 design, Agent 02 font catalog | `4e50c88` | 8 original presets with live mini previews open the sectioned editor prefilled; all 8 pass AA. Open: shared 250–300 family catalogue (fonts are free text with suggestions) |
| 11 | Playground controls and font selector | **Done (controls)**; font catalogue open | Claude 2 layout, Agent 02 catalog | `68778a1` | Controls grouped by Colours/Typography/Layout/Spacing/Shape/Motion; colours named by role (Surface, Text, Border, Glow; brand colours by name), no raw hex labels |
| 12 | Dashboard overview without fake data | **Done** | Claude 2 | `68778a1` | Continue card (most recent device-local project/item or a first step), compact real counts under 'On this device', live library count |
| 13 | Projects expectations and save status | Open | Claude 2, Agent 02, Agent 01 | | Never claims sync without server confirmation |
| 14 | AI Studio understandable for beginners | Open | Claude 2 design, Agent 02, Agent 01 provider | | Starter prompts; origin label on every result |
| 15 | Accessibility Check larger preview, copyable fix prompt | **Done** | Claude 2 | `c6ed5af` | Preview + results take >50 % width beside a tabbed editor; Fix prompt lists every finding and copies |
| 16 | Prompts library quality and generator | Open | Claude 2 content, Agent 01/02 | | Distinct, tested prompts; generator says whether output is composed or generated |
| 17 | Learn expansion | Open | Claude 2 | | Pathway + FAQ with real content |
| 18 | Mascot states and animation | **Done (consistency)**; 2 states unused | Claude 2 | `c6ed5af` | Title matches nav; same state names everywhere; each state shows the product moment that uses it; Waiting/Goodbye marked unused |
| 19 | Templates and curated packs | Open | Claude 2 | | 12 original templates, 6 job-focused packs |
| 20 | Six reduced-motion failures | **Done**; Agent 03 test 4/6, 2 need an assertion correction | Claude 2, Agent 03 | `9e8fa9a` | Agent 03 re-run after assertion review |
| 21 | Remaining reduced-motion inventory | **Done** — 0 motion records without a fallback | Claude 2 | `1e8d20b`, `104fb2a` | 83/83 verified in Chrome (no transition/animation > 1 ms under reduce, no content lost); 13 JS animations stop under reduce |
| 22 | Component library 1,800–2,200 | **2,186 validated** (2,200 built; 14 trivial duplicates held back) | Claude 2, Agent 03 | `c4a3eb8` | 2,186 recipes, 57 categories, all loaded by the app (`44fb71e`), 0 JS errors, 0 overflow at 390/1024 px, a11y serious findings 254 → 4 audit-tool limits |
| 23 | Knowledge Core id collisions `ai` / `playground` | Not changed | Agent 01 | | Unique ids across resource types |
| 24 | Code Checker false JS errors (found in audit) | **Done** | Claude 2 | `002c28d` | Valid JS produces no error |
| 25 | Code Doctor false "Added max-width" and brace corruption (found in audit) | **Done** | Claude 2 | `002c28d` | Reports only changes it made; mixed HTML never gets appended braces |
| 26 | About page founder portrait and mascot integration | **Done**; portrait publication pending | Claude 2 | `23bc9e9`, `c6ed5af` | Mascot showcase unchanged; portrait layout kept behind `FOUNDER_PORTRAIT_PUBLISHED` (false until approved), so no missing-file request |
| 27 | Graceful portrait fallback when image missing | **Done** | Claude 2 | `27f5a61` | About page hides portrait container via onerror when `codely-brand/founder-portrait.webp` is absent; no broken image shown |
| 28 | Components missing from the app (found 2026-12-14) | **Done** | Claude 2 | `44fb71e` | index.html loads recipes-1..53; app shows 2,186 (was 1,089); `tests/recipe-wiring.test.js` guards it |
| 29 | About page: brand philosophy, expanded values, deeper founder story | **Done — founder approval needed for new copy** | Claude 2 | `c6ed5af` | Brand philosophy (3 principles + colour meanings), 8 values with 'In practice', 2 founder-story paragraphs using only approved facts. Founder: please confirm the Socials by Tine sentence and the 'handwritten notes' paragraph |
| 30 | Component QA of the full inventory | **Done**, see CODELY_REMAINING_DEFECTS.md | Claude 2 | `21dd929`, `ec1c424`, `c4a3eb8` | Fresh-page render audit, a11y audit, duplicate review, motion audit all run on every recipe |
| 31 | Application-wide standardisation | **Partial** | Claude 2, Agent 02 | | New pages use the cx-page header (eyebrow, h1, lede). Legacy lab views (Mascot Studio, Explore, Finder, Showcase) still use the older Back + breadcrumb header |
