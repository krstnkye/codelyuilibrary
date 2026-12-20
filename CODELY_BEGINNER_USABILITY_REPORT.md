# Codely beginner and first-time user report (Workstream 3)

Revision `9cc93dc`. **Method: heuristic persona walkthrough by Claude 02 using scripted Chromium. No real participants. No beta-tester opinions are quoted or implied.** Times are machine times for the scripted path, so they show the number of steps, not human speed.

## 3.1 First-use journey: Homepage → discovery → selection → customization → preview → export

| Step | What the beginner does | Result | Friction |
|---|---|---|---|
| 0 | Opens Codely | Members-only sign-in. Clear labels, password reveal, helpful error (“Incorrect email or password. If you requested access, an admin has to approve it first.”) | None |
| 1 | Signs in for the first time | Full-screen boot terminal (“codely init --lab… Loading 2186 components…”) then “Enter the Lab”. Skip intro, Simple mode, Esc | **Must click to continue.** Terminal language is intimidating for non-coders (PX-13) |
| 2 | Reads the homepage | Headline, plain description, hero search “describe what you need” | The inventory line lists frameworks with no explanation (fine for pros; see 3.2) |
| 3 | Types “pricing section for a SaaS website” in the hero search | Components page with 100 results. Top 5 are all pricing components | The count is capped (PX-07). Sort says “Featured”, not best match (PX-08) |
| 4 | Opens Highlighted Pricing Card | Detail with breadcrumb, description, tags, live preview, Customize panel | Six action buttons. “Implementation brief” is unclear to a beginner. A **Free** badge in a paid product (PX-01) |
| 5 | Changes Accent colour | Preview updates instantly | Other colours are labelled by hex (PX-10) |
| 6 | Presses Copy | Toast “index.html copied” | **Customized colour is not in the copied file** (PX-02). The beginner believes they have their version |
| 7 | Downloads ZIP | `highlighted-pricing-card.zip` with README and six formats. Customization present in 5 of 6 | Tailwind silently uncustomized (PX-11). README is clear: “Open index.html in a browser” |
| 8 | Presses Reset | Code returns to the exact original | None. Good feedback |

**Outcome:** a first-time user can complete discovery → customize → preview → ZIP export without outside help (scripted path: 8 steps, ~13 s machine time including the intro). The one serious trap is step 6 (PX-02). A non-coder who only uses Copy will paste uncustomized HTML into a page builder and lose the styles entirely, because the CSS is in another tab.

## 3.2 Terminology (where help is genuinely needed)

Keep explanations short and optional (a tooltip or a single muted line). Do not add tutorials.

| Term (where seen) | Needed? | Suggested ≤ 15-word help text |
|---|---|---|
| HTML/CSS/JS tab | Yes, for beginners | “Works anywhere: page builders, plain websites, Systeme.io.” |
| React / TypeScript React / Next.js | Short | “For developers using these frameworks. Not sure? Use HTML/CSS/JS.” |
| Tailwind CSS | Short | “For projects already using Tailwind. Uses the original design values.” (PX-11) |
| Standalone export / ZIP | Yes | “Every format plus a README with where each file goes.” |
| Component recipe | Avoid the word in the UI (the topbar search says “Search 2186+ recipes…”). Use “components” | — |
| Agent Pack | Not visible to users (unavailable) | Don’t surface until it exists |
| Design System / Brand Kit | Yes | “Your colours, fonts and radius, applied to every component.” (already on the Brand Kits page) |
| Blueprint | Visible only in Studio tools | “A full project package for AI coding tools.” |
| Remix | Yes (AI Studio) | Existing tile text “Variations of one” is enough |
| Framework compatibility | Shown as raw ids in AI results (“html, react, tsx, next, systeme”) | Use display names (HTML, React, TypeScript, Next.js, Systeme.io) |
| X-Ray (topbar) | Yes. No label explains it | Tooltip: “Show the structure and spacing of any preview.” |

## 3.3 Guidance and feedback

| Area | Observed | Verdict |
|---|---|---|
| Empty states | Projects, Dashboard, AI results: mascot + one line + primary action (“Create your first project”) | Good |
| Search no results | “No components match” | Add 2–3 suggestions and the AI Studio link (P3, part of PX-09) |
| Errors | Sign-in errors specific. AI empty prompt validated (Codex e2e) | Good |
| Success | Toasts for copy (“style.css copied”), sign-in, saves | Good. The copy toast should name what was copied, and does |
| Reset | Present on Customize and Playground | Good |
| Export instructions | README per format, platform paste guides | Good, but hidden behind the download |
| Unavailable features | About ecosystem labels (“Available with limits”, “In development”). AI demo-mode banner | Good. Pricing page contradicts it (PX-01) |
| Offline | No indicator (PX-17) | Gap |

## 3.4 Onboarding recommendations (only for confirmed problems)

1. Make the boot intro non-blocking (PX-13). Confirmed blocking.
2. Fix Copy after customization (PX-02). Confirmed data-loss-like confusion.
3. One text link under the hero CTAs: “New to code? Start with lesson 01” (PX-27). Lesson 01 already exists.
4. Do **not** add a product tour, checklists or coach marks. Nothing observed justifies them.

## 3.5 Evidence log

| Task | Completed | Abandoned | Steps | Errors | Recovery |
|---|---|---|---|---|---|
| Sign in | ✔ | — | 3 | Wrong password shows a clear error | Retype |
| Find a pricing section | ✔ | — | 2 | — | — |
| Customize the accent | ✔ | — | 1 | — | Reset works |
| Get customized code via Copy | ✘ (wrong file) | — | 1 | Silent | Switch to the style.css tab and copy again (not discoverable) |
| Get customized code via ZIP | ✔ (5/6 formats) | — | 1 | Tailwind uncustomized | None needed for HTML users |
| Ask the AI to adapt the component | ✘ (irrelevant answer) | — | 2 | PX-03 | “Ask Codely to modify” button works instead |
| Save to a project | ✔ per Codex e2e, not repeated here | | | | |

Scripts: `docs/product-experience/evidence/scripts/journey.js`, `custom.js`, `custom2.js`, `ai.js`, `zip.js`.
