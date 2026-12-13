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
| 10 | Brand Kit redesign with premade kits and font picker | Open | Claude 2 design, Agent 02 font catalog | | 8 original presets, sectioned editor, shared 250–300 family catalog |
| 11 | Playground controls and font selector | Open | Agent 02 catalog, Claude 2 layout | | Controls grouped by role, no raw hex labels |
| 12 | Dashboard overview without fake data | Open (current data is honest) | Claude 2, Agent 02 | | Continue card, real counts with scope labels |
| 13 | Projects expectations and save status | Open | Claude 2, Agent 02, Agent 01 | | Never claims sync without server confirmation |
| 14 | AI Studio understandable for beginners | Open | Claude 2 design, Agent 02, Agent 01 provider | | Starter prompts; origin label on every result |
| 15 | Accessibility Check larger preview, copyable fix prompt | Open | Claude 2, Agent 02 | | Preview ≥ 50 % width; prompt copy works |
| 16 | Prompts library quality and generator | Open | Claude 2 content, Agent 01/02 | | Distinct, tested prompts; generator says whether output is composed or generated |
| 17 | Learn expansion | Open | Claude 2 | | Pathway + FAQ with real content |
| 18 | Mascot states and animation | Reviewed (10 states, reduced-motion pose); no change yet | Claude 2, Agent 02 | | Each state used by a real product moment |
| 19 | Templates and curated packs | Open | Claude 2 | | 12 original templates, 6 job-focused packs |
| 20 | Six reduced-motion failures | **Done**; Agent 03 test 4/6, 2 need an assertion correction | Claude 2, Agent 03 | `9e8fa9a` | Agent 03 re-run after assertion review |
| 21 | Remaining reduced-motion inventory | **268 fixed**, 40 JS-motion open | Claude 2 | `1e8d20b` | Agent 03 audit reports 0 missing |
| 22 | Component library 1,800–2,200 | **1,250** (checkpoint 2 reached, pending acceptance) | Claude 2, Agent 03 | `1b92ef1` | 1,250 validated recipes across 57 categories, 132/132 tests, 0 lint/check errors |
| 23 | Knowledge Core id collisions `ai` / `playground` | Not changed | Agent 01 | | Unique ids across resource types |
| 24 | Code Checker false JS errors (found in audit) | **Done** | Claude 2 | `002c28d` | Valid JS produces no error |
| 25 | Code Doctor false "Added max-width" and brace corruption (found in audit) | **Done** | Claude 2 | `002c28d` | Reports only changes it made; mixed HTML never gets appended braces |
| 26 | About page founder portrait and mascot integration | **Done** | Claude 2 | `23bc9e9` | Mascot showcase uses canonical `mascot.webp` with ambient glow; founder portrait displayed with rounded corners; responsive mobile layout; reduced-motion support; portrait file excluded from git until publication approved |
| 27 | Graceful portrait fallback when image missing | **Done** | Claude 2 | `27f5a61` | About page hides portrait container via onerror when `codely-brand/founder-portrait.webp` is absent; no broken image shown |
