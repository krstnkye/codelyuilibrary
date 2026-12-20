# Project Portability Standards

An export may be called **portable** for an environment only after it passes that environment's check, recorded with date and revision.

## Levels

| Level | Meaning | Check |
| --- | --- | --- |
| P0 | Files only | ZIP opens; manifest lists every file |
| P1 | Plain-host portable | Served by a plain static server with no Codely runtime: every page HTTP 200, no console errors, no failed local requests, no external requests needed, no horizontal overflow at 320/390/1440px | `tools/professional-workflows/portability-check.js` |
| P2 | Behaviour portable | Interactive features work on the plain host (script per project or kit) | e.g. `starter-kit-interactions.js` |
| P3 | Framework portable | Builds and runs in the named framework's own toolchain (`npm run build` + smoke test) | Not available for whole projects today |
| P4 | Independently accepted | Codex 03 reproduces P1–P3 on a clean machine | Codex 03 |

## Current status (2026-12-20)

| Export | Level reached | Evidence |
| --- | --- | --- |
| Creator static site (all 5 kits), packaged through the Agent Pack | P1 | Scenario probe: 8 scenarios × 9/9 |
| SaaS app shell kit | P2 | 9/9 render, 13/13 interactions |
| Library component exports (HTML, React, TSX, Next.js, Tailwind, Systeme) | Not measured here | Covered by existing export tests; P3 per framework not shown |
| React/Next.js/Vue/Astro/WordPress whole project | None | No such export exists (PW-06) |

## Required contents of a project export

Source pages and assets; shared CSS and JS; `design-tokens.css` and `.json`; `DESIGN.md`; `DEPENDENCIES.md` (packages and hosted requirements); `README.md` with run instructions (**missing in the in-app Creator export today**; present in the server Agent Pack, PW-02); `AGENTS.md` + checklist when a blueprint exists; a manifest naming every page. Never: credentials, `.env`, account data, Project Brain content, founder paths.

## Rules

- Forms with no configured endpoint must state that nothing was sent.
- Every external dependency is listed with version and purpose; zero is preferred.
- Responsive and reduced-motion behaviour must survive export (no reliance on the Codely app stylesheet).
- Claims in product copy match the level reached: "Download a static site" yes, "Export to Next.js" only for components.
