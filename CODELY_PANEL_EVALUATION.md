# Codely panel evaluation

Date: 2026-12-13. Evaluated: baseline `8deae09` and this branch (`claude/strict-product-audit`). Method and limits: see `CODELY_STRICT_PRODUCT_AUDIT.md`. Areas marked *unverified* were not tested and earn no credit.

## Score (out of 100)

| Category | Max | Baseline | This branch | Main deductions |
|---|---|---|---|---|
| Functional completeness | 20 | 11 | 12 | AI runs only in demo mode here (no provider key); all work stays in one browser; 3 templates; Code Checker's JS check reported false errors and Code Doctor claimed a fix it never made (both fixed). |
| UX and navigation | 15 | 7 | 9.5 | 34-link sidebar plus a duplicate top nav, header overlap, two toggles, stale active states (fixed). Still three overlapping browse tools and two overlapping code tools. |
| Visual design and brand | 10 | 6.5 | 7 | Consistent tokens and brand; but legacy pages (Library, Explorer, Checker, Doctor) use older styling; oversized icon tiles on Dashboard and AI Studio; mono uppercase eyebrows everywhere. |
| Beginner usability and onboarding | 10 | 5 | 5.5 | Boot intro is decorative, no first-task guide, no FAQ, Learn has 12 lessons and no pathway. |
| AI and creative-tool usefulness | 10 | 5 | 5.5 | AI output with a real model *unverified*; demo is honestly labelled. Playground and a11y check are genuinely useful; Brand Kits have no presets. |
| Accessibility and responsive | 10 | 6.5 | 7.5 | No overflow on 21 routes at 390 px; 308 motion records lacked reduced-motion handling (now 40); 42 of 809 components had serious automated findings. Zoom 200 %, screen readers *unverified*. |
| Performance and reliability | 10 | 6 | 6 | All recipe files load up front (1.57 MB raw before, 1.85 MB after the batch; +65 KB gzip). Endless rAF loop in one cursor component removed. LCP/INP *unverified*. One flaky browser check. |
| Security, privacy and trust | 5 | 3.5 | 3.5 | Members-only gate, sandboxed previews, CSP, no client secrets. No independent penetration test; data protection limited to local storage. |
| Resource and educational quality | 5 | 3 | 3.5 | 809 original components (1,089 after this batch); 42 prompts; 12 lessons. |
| Professional and commercial value | 5 | 2 | 2 | No payment processing, no deployment, no cross-device sync. |
| **Total** | **100** | **55.5 (range 52–58)** | **62 (range 58–65)** | |

**Release blockers regardless of score:** user projects exist only in one browser profile (data loss on a new device or cleared storage); no live AI provider; no billing; not deployed. Codely is not ready for paying customers.

## Panel questions

- **What makes Codely different from an ordinary component library?** Live sandboxed previews with per-component accessibility notes, multi-format export only where code exists, and a playground and a11y checker in the same place. That is a real difference. The "creative platform" claim (AI, brand system, projects) is not yet earned because those parts are local-only or demo.
- **Why choose it over separate tools?** For a beginner pasting code into a page builder, one place to find, adjust, check and copy is valuable. A professional would still use their own editor and a real linter.
- **Coherent central purpose?** Partly. The core loop (find → customise → check → export) is coherent. Mascot Studio, nine platform guides and three browse tools dilute it; the new sidebar reduces that.
- **Which features provide genuine value?** Components with previews, Playground, Accessibility Check, export formats.
- **Which are redundant?** Code Library, Explorer (vs Components); Code Checker vs Code Doctor.
- **Which advertised features are incomplete?** AI Studio without a provider; Templates (3); Brand Kits without presets; Projects (no sync); Agent Pack export (blocked per `CODELY_NEXT_STEPS.md`).
- **Can a beginner do something meaningful?** Yes: find a button or form, change its colour, copy HTML into a builder. Verified end to end in the browser.
- **Can a professional work efficiently?** Search and filters are fast; the lack of a real linter, version control and sync limits professional use.
- **Does it earn trust?** The honesty labelling earns trust. The false Code Checker error and the Doctor's false claim undermined it before this batch.
- **Are projects and data protected?** Only within one browser; no server-side backup for workspace data yet.
- **Are AI capabilities implemented?** The provider adapter exists server-side; with no key the product runs deterministic demo output, clearly labelled. Live quality *unverified*.
- **Suitable for paying customers?** No, see blockers.
- **What would make customers leave?** Losing work when switching devices; AI that only returns library matches; thin templates.
- **What prevents commercial release?** Persistence and sync, payments, live AI, deployment, an independent security review.
