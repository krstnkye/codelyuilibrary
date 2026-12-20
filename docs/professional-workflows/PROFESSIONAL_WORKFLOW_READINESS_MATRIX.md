# Professional Workflow Readiness Matrix

Measured on 2026-12-20 with `tools/professional-workflows/scenario-probe.js` against the 2,186-ID registry of candidate dbb15f6 and the Creator/compiler on main b5ad3e8. Raw output: [evidence/scenario-readiness.md](evidence/scenario-readiness.md), [evidence/scenario-readiness.json](evidence/scenario-readiness.json).

Question per scenario: can a user go from idea to a complete, customised, usable and exportable project?

| Scenario | Idea → plan | Customise | Usable without more build | Export | Exported site renders on a plain host | Verdict |
| --- | --- | --- | --- | --- | --- | --- |
| Corporate website | Blueprint (this branch) | Partial: Creator SaaS kit | No: news/CMS + form delivery | Static ZIP | 9/9 | Starter only |
| E-commerce storefront | Blueprint | Components only | No: catalog, cart, payments | Per component | n/a | Not ready |
| SaaS app + dashboard | Blueprint | Marketing via Creator; app via **SaaS app shell kit** | No: auth, API | Static ZIP + kit | 9/9, kit 9/9 | Credible front end |
| Professional portfolio | Blueprint | Yes: Creator portfolio kit | Form delivery only | Static ZIP | 9/9 | Nearly complete |
| Creative agency | Blueprint | Partial: portfolio kit | Case studies + form | Static ZIP | 9/9 | Starter only |
| Educational platform | Blueprint | Components only | No: courses, accounts, video | Per component | n/a | Not ready |
| Service business | Blueprint | Partial: architecture kit | Booking + maps | Static ZIP | 9/9 | Starter only |
| Lead generation funnel | Blueprint | Yes: Field Notes kit | Form endpoint only | Static ZIP | 9/9 | Nearly complete |
| Product landing page | Blueprint | Yes: Launch Sequence kit | Waitlist endpoint only | Static ZIP | 9/9 | Nearly complete |
| Startup MVP | Blueprint | Marketing via Creator; app via SaaS shell | No: core workflow, auth | Static ZIP + kit | 9/9 | Credible front end |
| Interactive brand experience | Blueprint | Components only | No: story build | Per component | n/a | Not ready |
| Codely 2050 immersive site | Blueprint | Prompts/blueprints only | No | None | n/a | Not ready |

"9/9" = 3 pages × 320/390/1440px, HTTP 200, no console errors, no failed local requests, no horizontal overflow, one `h1`, `lang`, `<main>`, with every external request blocked.

## Gaps that block professional completion

1. **Planning text leaks into the site (PW-01).** In every kit-backed scenario the setup objective is rendered as hero copy. The blueprint route avoids this by passing a separate audience-facing summary; Creator itself still needs the fix.
2. **Forms never deliver.** Correct and honest (no fake success), but every scenario needs a documented integration path. The blueprint lists it as an integration step with acceptance criteria.
3. **No application layer.** Creator builds marketing sites and funnels. The SaaS app shell kit covers the signed-in UI; data and auth remain the user's backend.
4. **Four scenarios have no starting point above component level** (PW-10, PW-11).
5. **Export lacks continuation docs** (PW-02). The agent package on this branch shows the target shape.

## Unnecessary friction observed

- Creator asks for an "objective" that is then published. Ask for "one line visitors will read" instead, and keep objectives in the plan.
- Kit choice is by name; users think in scenarios. Offer scenario first, then the matching kit with an honest fit label (strong / partial / marketing-only).

Re-run the probe after any Creator, kit or registry change; the matrix is generated from `Blueprint.readinessMatrix()` so it moves with capabilities.
