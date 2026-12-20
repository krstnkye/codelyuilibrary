# Codely visual consistency audit (Workstream 8)

Revision `9cc93dc`. Themes reviewed: Dark (default), Light, Midnight (`evidence/15-themes-light-midnight-sheet.png`). The identity (dark interface, lime primary, violet AI accent, Space Grotesk / Inter / JetBrains Mono, mascot) is strong and consistent on the main surfaces.

| Pattern | Consistent? | Inconsistency | Fix (token- or shared-level) | ID |
|---|---|---|---|---|
| Primary colour across themes | Partly | Midnight swaps lime for blue on headline, primary buttons and pills, but the marquee stays lime | Keep `--c-primary` lime in Midnight, or get a founder decision | PX-06 |
| AI accent (violet) | Yes | — | — | — |
| Floating action button | No (fixed) | Light theme: label inherited dark ink on a fixed dark pill | `.fab` fixed ink | PX-22 ✔ |
| Icon sizing | No (fixed in two places) | Unsized SVGs from `icon()` fill their container on AI Studio tiles and Dashboard stats | Explicit sizes. **Recommendation to Codex 02:** give `icon()` a default `width/height="20"` attribute so any future unsized use stays small. CSS rules still override it | PX-23 ✔ |
| Page headers | Mostly | Design Atlas and Reference Studio lack the shared eyebrow + H1 + lead header and use flat grey full-width buttons | Apply the shared `cx-head` and `btn` classes | PX-18 |
| Classic pages | No | Code Library / Explorer use the older lab.css look (Back button, different cards, “Page 1 of 92”) | Fold under More tools (PX-05). Restyle only if kept | PX-05 |
| Buttons | Yes | Primary lime, secondary outline, violet for AI, `sm` size consistent | — | — |
| Inputs / selects | Yes | Lime focus ring, custom select chevron | Codex 03: account-menu focus ring missing | Codex 02 |
| Cards | Yes | Same radius, border and hover | — | — |
| Badges | Mostly | A lime “Free” badge on every component reads as a price | Remove (PX-01) | PX-01 |
| Empty states | Yes | Mascot + one line + action across Projects, Dashboard, AI | — | — |
| Status messages / toasts | Yes | Bottom-right toast with a green dot | Overlaps the FAB position on mobile. Acceptable while the toast is brief | — |
| Loading | Mostly | Boot terminal shows a fake progress list | PX-13 | PX-13 |
| Motion | Yes | Reduced motion removes infinite animation (measured 0) | Codex 03: sign-in spinner still rotates under reduced motion | Codex 02 |
| Dialogs | Yes | Enlarged preview, chat | — | — |

No new decorative elements are proposed.
