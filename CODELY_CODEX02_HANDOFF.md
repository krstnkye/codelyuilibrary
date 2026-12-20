# Claude 02 → Codex 02 handoff (product experience)

Base: `9cc93dc`. Branch: `claude/claude02-product-experience`.

## 1. Commit to integrate (shared files, small)
`055bda6` fix(ux): readable Ask AI button in light theme, compact mobile FAB, sized AI Studio and Dashboard icons
- `style.css` `.fab` color `var(--ink)` → `#F5F5F0` (the background is a fixed dark pill)
- `index.html` FAB label wrapped in `<span>` so the existing `@media (max-width:600px){.fab span{display:none}}` applies
- `platform.css` `.cx-mode svg{22px}`, `.cx-stat-ic{20px}`
- `platform/workspace.js` dashboard stat icon gets class `cx-stat-ic`
Gates on 055bda6: lint 485 files / 2,186 recipes ✔, check 0 errors ✔, npm test 235/235 ✔, e2e “All browser checks passed” ✔. It cherry-picks cleanly onto dbb15f6 (no overlap with its 6 commits).

## 2. Requested implementations (wording and acceptance are in the register)
| ID | Pri | Change | Files (likely) |
|---|---|---|---|
| PX-02 | P1 | “Copy all files” primary action, or switch to the changed file after customizing. Mark changed tabs | `platform/library.js`, `core/customize.js` |
| PX-03 | P1 | Local chat: on component pages, answer customize/platform/explain intents with links to Customize, Platform paste guide and “Modify in AI Studio”. No unrelated recipe lists | `app.js` chat helper |
| PX-04 | P1 | Rename: page = “AI Studio”, chat = “Ask Codely” (FAB label, chat title, palette), detail button “Modify in AI Studio” | `platform/studio.js`, `index.html`, `app.js`, `platform/shell.js`, e2e strings |
| PX-05 | P1 | Sidebar regrouping per IA report §5.3. No hash removed | `platform/shell.js` |
| PX-06 | P1 | Midnight `--c-primary` lime (after founder decision) | theme tokens |
| PX-01 | P1 | Remove `#pricing` route, footer link, homepage pricing teaser and per-card “Free” badge. Reuse `claude/remove-pricing-page` 33614d2 | `platform/studio.js`, `platform/library.js`, `platform/shell.js` |
| PX-07/08/09 | P2 | Search: true or “100+” count. Best match when `q`. Synonyms for contact/booking | `core/search-intelligence.js`, `platform/library.js` |
| PX-10 | P2 | Role names for unnamed colours | `core/customize.js` |
| PX-11 | P2 | Tailwind disclosure or parity | export |
| PX-12 | P2 | JS-timer motion note | `core/customize.js` |
| PX-13 | P2 | Non-blocking boot intro (founder) | `lab.js` |
| PX-14 | P2 | Mobile detail actions → More menu | `platform/library.js` |
| PX-16 | P2 | Admin console overflow at 390 | `platform.css` admin table |
| PX-17 | P2 | Offline status chip | shell |
| PX-18 | P2 | Shared header/buttons on Design Atlas and Reference Studio | `platform/studio-atlas.js`, `studio-reference.js` |
| PX-20 | P2 | `CX.setMeta` for Account, Motion, Director, 2050, Atlas, Reference | those views |
| PX-21 | P2 | `.cx-hero` padding-top `clamp(16px,3vw,40px)` **only after the founder screenshot confirms it** | `platform.css:384` |
| PX-24/25/26 | P3 | Clear stale header search · chat scroll-to-top · Customize helper line | — |
| — | P3 | `icon()` default `width="20" height="20"` attributes to prevent future unsized icons | `platform/shell.js:49` |
| — | P3 | Admin form handler sets `#home` directly (it currently sets `#admin` and relies on a later redirect; F31 expects `#home`) | `platform/account.js:297` |

Claude 02 will review each PR against the register’s acceptance criteria and supply copy on request.
