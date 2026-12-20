# Codely responsive product usability matrix (Workstream 9)

Revision `9cc93dc`, member account, dark theme. Measured: document `scrollWidth` vs viewport, interactive elements under 24 px inside the main content, console errors. Raw data: `evidence/data/responsive-sweep.json` (77 rows), `admin-sweep.json`, `route-sweep-member-1440.json` (38 routes). Screenshots under `evidence/`. Component-recipe defects belong to Claude 01 and are listed by Codex 03, not here.

| Surface | 320 | 360 | 390 | 768 | 1024 | 1280 | 1440 | 1920 | Product findings |
|---|---|---|---|---|---|---|---|---|---|
| Homepage | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | Ask AI overlap fixed (PX-15) |
| Navigation (topbar + drawer) | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | Topbar top = 0 at all widths |
| Component gallery | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | Filters collapse to a “Filters” button on mobile |
| Component detail | ⚠ | ⚠ | ⚠ | ✔ | ✔ | ✔ | ✔ | ✔ | 6 stacked actions push the preview below the fold (PX-14) |
| Enlarged preview | n/m | n/m | ✔ (Codex 03) | n/m | n/m | n/m | ✔ | n/m | Focus escape at 390/1440 per Codex 03 |
| Customization | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | Codex 03: Font + Escape after Reset fails at 390 |
| Search | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | — |
| AI Studio | ⚠→✔ | ⚠→✔ | ⚠→✔ | ✔ | ✔ | ✔ | ✔ | ✔ | Oversized tiles fixed (PX-23) |
| Ask Codely chat | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | Panel `min(430px, 100vw-24px)` |
| Playground | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | — |
| Projects / Dashboard | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | Long data-locality note on mobile (P3) |
| Create | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | — |
| Account controls | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | — |
| About | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | 13 text links 20–23 px tall (6 ecosystem “Open … →” links, 7 footer links). They likely pass WCAG 2.5.8 through the spacing exception. P3: give footer links 24 px min-height |
| Admin console | n/m | n/m | ✘ | n/m | n/m | n/m | ✔ | n/m | Page overflow 579 px at 390 (PX-16) |

✔ = no overflow, no small non-inline targets, no console errors · ⚠ = usable with friction · ✘ = defect · n/m = not measured. No console errors were recorded on any of the 77 + 38 route loads.
