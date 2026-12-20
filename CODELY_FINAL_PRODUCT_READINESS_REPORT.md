# Codely final product experience readiness (Workstream 14)

Candidate evaluated: `9cc93dc39f4a90b2b9398845d816ee56ddb7eea2` plus Claude 02 fixes `055bda6` (`claude/claude02-product-experience`).
**All persona walkthroughs are heuristic evaluations by Claude 02 in scripted Chromium with synthetic accounts. No human research was conducted and no participant feedback exists.**

## Persona walkthroughs

| # | Persona | Intended goal | Supported workflow today | Completed | Failed / blocked | Confusing | Guidance needed | Overall | Top improvements |
|---|---|---|---|---|---|---|---|---|---|
| 1 | First-time beginner | Find and use a nice section | Home search → detail → customize → ZIP | Find, preview, customize, ZIP | Copy after customizing gives unchanged HTML | Boot terminal, hex colour names, “Free” badge | Which format to pick | Good, with one trap | PX-02, PX-13, PX-10 |
| 2 | Non-technical site builder (Wix/WordPress) | Paste a component into a builder | Detail → Platform paste guide → HTML/CSS/JS | Guide found, honest “doesn’t publish” note | Copy-only users lose CSS | Where to put CSS | One line on the HTML tab | Fair | PX-02, terminology help |
| 3 | Professional developer | Grab React/Next code | Framework tabs, ZIP with deps and placement | ✔ | Tailwind ignores customization | — | — | Good | PX-11 |
| 4 | Web designer | Brand-consistent set | Brand Kit → variants, Design Atlas, Gradient/Background | ✔ variants | Atlas → components hand-off missing | Atlas looks different | — | Fair | PX-18, FE hand-off |
| 5 | Funnel builder | Build a funnel | Create › Funnels kits, Systeme.io export | ✔ kit and package (Codex e2e) | Hosted submissions unavailable (disclosed) | Projects vs Create | One-line explanation | Fair | Projects/Create copy |
| 6 | Freelancer | Reuse across clients | Brand Kits, Collections, Projects (local) | ✔ | No cross-device sync | “On this device” limits | — | Fair | DEF-008/012 |
| 7 | Agency user | Client workspaces, handoff | Not available (backend only) | ZIP handoff per component | Client mode, team sharing, Agent Packs | — | Expectation setting | Not ready | Keep unadvertised (PX-28) |
| 8 | Vibe coder | Get context into an AI coding tool | Implementation brief → Prompts, ZIP | ✔ single component | Ask chat ignores page context. Agent Packs unavailable | Five AI names | — | Fair | PX-03, PX-04 |
| 9 | Returning member | Continue work | Dashboard, Recently Used, Projects | ✔ (same browser) | Different device | — | — | Fair | Sync |
| 10 | Founder administrator | See the homepage, then manage members | Admin sign-in → `#home`, account menu → Admin console | ✔ both | Mobile admin overflow | — | — | Good | PX-16 |

## Recommendation

**Ready for controlled beta (product experience)**, conditional on the four “must” items in `CODELY_30_DAY_BETA_EXPERIENCE_PLAN.md` (PX-01, PX-02, PX-03 or its mitigation, PX-13), and **subject to technical and independent acceptance**: Codex 01 integration, Codex 03 acceptance, and the open engineering gates (DEF-001/002/008/009/013, accessibility, cross-browser).

- Not “expanded beta”: the agency and vibe-coder workflows stop at single components, and P1 items remain.
- This is **not** a production authorization. Production remains **HOLD**. The founder retains final approval. Founder acceptance of the homepage, About copy and audio is **not** claimed.
