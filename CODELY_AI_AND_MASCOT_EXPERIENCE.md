# Codely AI, Ask Codely and mascot experience (Workstream 7)

Revision `9cc93dc`. No AI provider key was configured, so everything below is **demo/local mode**. Live-provider behaviour is unverified (DEF-009). Nothing here implies that unsupported tasks were performed.

## 7.1 Ask Codely chat (floating “Ask AI”)

| Aspect | Observed | Verdict |
|---|---|---|
| Discoverability | FAB on every page, bottom-right, violet ring. Label hidden on ≤600 px after fix 055bda6 | Good. The name conflicts (PX-04) |
| Open/close | Opens a panel titled “Codely AI” with “New” and “×”. Esc and focus return pass (maintained e2e) | Good |
| Status | “Local helper · no AI connected” plus an intro line saying it answers with built-in rules | Honest |
| Suggested actions | Fix my broken code · Find a component · Customize my code · Where do I paste this? | Useful chips |
| Answer quality (local) | On a component page, a customize + WordPress question returned unrelated recipes | **PX-03 (P1)** |
| Scroll on open | First message cut off at the top | PX-25 |
| Streaming, cancel, retry, provider errors | Not reproducible without a provider. Codex 03 recorded demo cancellation and retry passes | Unverified live |
| Component/project context | Not used by the local helper (PX-03). AI Studio Remix receives the component via `?component=` | Partial |

## 7.2 AI Studio (`#ai`, heading “Ask Codely”)

| Step | Observed |
|---|---|
| Start | 7 mode tiles (Generate, Remix, Repair, Explain, Convert, Brand, Page). Before fix 055bda6 the icons filled each tile, so the form sat below the fold on mobile |
| Requirements | Textarea with example chips, output format (HTML/CSS/JS, React, TSX, Next.js), optional approved resource, Ctrl+Enter |
| Disclosure | “Demo mode · no AI model connected. Results are assembled from the Codely library with rule-based tools. How to connect a provider.” A result badge also says “Demo mode”. A warning says AI output can be wrong and should be tested |
| Result | “Demo mode picked Three-Tier Pricing Table… as the closest match”, with approved source, variant, compatibility, Open in Playground, Save to project, Copy, ZIP, customize, preview, code, accessibility notes and checker |
| Revise / save / export | Customize-selected-implementation panel, Save to project, ZIP. History list |
| Failure recovery | Empty prompt validated (Codex e2e) |

Verdict: AI Studio is honest and complete for demo scope. Remaining issues are naming (PX-04) and compatibility shown as raw ids (`html, react, tsx, next, systeme`), which should use display names (P3).

## 7.3 Mascot

Assets in the repo: `mascot.webp` (app), `codely-brand/mascot-waving.png`, `mascot-covering-eyes.svg`. States referenced in code: welcome, thinking, coding, explaining, pointing-up/right/left/down, celebrating, confused, sleeping, waiting, covering-eyes (admin sign-in), waving (member sign-in).

| Placement | Observed | Verdict |
|---|---|---|
| Member sign-in | Waving, above “Welcome” | Good |
| Admin sign-in | Covering eyes (“Every sign-in is logged”) | On-brand, purposeful |
| Home preview | 65×92 px at the preview’s bottom-right edge | Doesn’t cover the preview chips at 1440. At 390 it sits beside the chips |
| Empty states (Projects, Dashboard, AI results, Ask Codely chat avatar) | Consistent mascot plus one line | Good, not distracting |
| Reduced motion | With `prefers-reduced-motion: reduce`, **zero** infinite animations on sign-in and home (measured) | Pass |
| Mobile | No overlap with primary actions found at 320–390 | Pass |

No mascot redesign is proposed. Mascot Studio sits under “Classic” in the sidebar. Move it to “More tools” (PX-05).

## 7.4 Audio

Optional UI sound: the topbar sound toggle and Settings volume, off by default, starting only after explicit action (feature matrix). The audio candidate `claude/f30-audio-system-latest` 61dc651 is **not integrated**. **Founder listening approval has not been given and is not claimed.** Codex 03 should verify mute persistence across reloads in the integrated candidate.
