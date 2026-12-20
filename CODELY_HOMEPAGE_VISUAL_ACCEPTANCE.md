# Codely homepage visual acceptance (Workstream 1)

Revision: `9cc93dc` (application code also matches `9fd5397`/`c373fc7`. `dbb15f6` has no layout or CSS differences that affect the homepage).
**Reference screenshot:** the founder-approved homepage screenshot was **not attached** to the assignment message in this thread, and none of the project uploads is that homepage. Until it is supplied, the acceptance criteria below use the elements the assignment lists and the current rendering (`evidence/03-member-home-1440.png`), which already contains all of them. **Founder acceptance is not claimed.**

## 1. Visual fidelity checklist (1440×900, dark theme, member)

| Element required by the founder | Present on 9cc93dc | Evidence |
|---|---|---|
| Dark background with subtle grid texture | Yes | 03-member-home-1440.png |
| Lime-green primary accent | Yes (headline “without starting from zero.”, Explore Components, Search, marquee) | same |
| Purple AI Studio accent | Yes (topbar AI Studio button, Ask AI ring) | same |
| Existing typography (Space Grotesk display, Inter body, JetBrains Mono eyebrow) | Yes | same |
| Header proportions | 69 px sticky topbar: menu, search (Ctrl K), Create · Components · Playground · Templates · Learn · Projects, X-Ray, sound, account chip, theme, AI Studio | same |
| Two-column hero | Yes at ≥961 px. Single column below (responsive adaptation, not a regression) | 07-member-home-390.png |
| Interactive component preview with selector | Yes: Neon Glow Button / Glassmorphism Card / Floating Label Input / FAQ Accordion | same |
| Codely mascot | Yes, bottom-right of the preview (65×92 px at 1440) | same |
| Floating Ask AI button | Yes. Icon-only ≤600 px after fix 055bda6 | 19-after-fixes-sheet.png |
| Component-category marquee | Yes (tilted lime band) | same |
| Headline “Build interfaces without starting from zero.” | Exact | same |
| Inventory and framework line | “2186 ORIGINAL COMPONENTS · HTML, REACT, TYPESCRIPT, NEXT.JS, SYSTEME.IO” | same |
| Supporting description, hero search, Explore Components, Open AI Studio | Present and functional (hero search → `#components?q=…`) | 09-search-pricing-saas.png |

## 2. Topbar spacing measurement (application viewport only, browser chrome excluded)

| Width | Topbar top | Topbar height | Hero eyebrow top | H1 top | Horizontal overflow |
|---|---|---|---|---|---|
| 320 | 0 | 69 | 118 | 197 | none |
| 360 | 0 | 69 | 118 | 197 | none |
| 390 | 0 | 69 | 118 | 174 | none |
| 768 | 0 | 69 | 144 | 176 | none |
| 1024 | 0 | 69 | 164 | 220 | none |
| 1280 | 0 | 69 | 204 | 236 | none |
| 1440 | 0 | 69 | 204 | 236 | none |
| 1920 | 0 | 69 | 204 | 236 | none |

`body` margin 0, `html` padding 0, no element renders above `.top` (only the off-screen skip link and the sr-only live region). **There is no empty space above the topbar in this build.** The visible gap is 135 px between the topbar and the hero eyebrow at ≥1280 px, caused by `.cx-hero{padding:clamp(28px,6vw,72px) 0 …}` plus page padding.
Possible explanations for the founder’s observation: (a) they mean this hero gap, (b) they were viewing another build (frozen beta `adbbfdc` or an older local copy), or (c) a browser zoom or OS-scaling difference. **Action:** the founder supplies the reference and problem screenshots. If (a), Codex 02 changes `.cx-hero` padding-top to `clamp(16px,3vw,40px)` (register PX-21). Claude 02 did not change the shared layout.

## 3. Authentication landing (requirement 1.4)

| Scenario | Result on 9cc93dc | Evidence |
|---|---|---|
| Public (signed out) `/#home` | Members-only sign-in card (“Welcome · Sign in to explore, customize and export every component”, Request access, Admin link). The homepage itself is not public | 01-public-signin-1440.png |
| Member signs in | Lands on `#home`, the same homepage. Sidebar collapsed. First sign-in on a new browser shows the boot intro first (PX-13) | 02-…png, 03-…png |
| Founder admin signs in through `#admin/login` | Lands on **`#home`** (verified at 1440 and 390). The admin console does not replace the homepage | 04-admin-home-1440.png, data/admin-sweep.json (`landed: #home`) |
| Explicit admin navigation | Account menu › “Admin console”, Account page “Admin console” button, sidebar account block → `#admin` | 05-admin-console-explicit-1440.png |
| Return to home | Logo, sidebar Home, browser Back | route sweep |
| Account controls | Account chip (initial + name), Sign out in sidebar and Account page | — |

Note for Codex 01/02: the admin form handler sets `location.hash='#admin'` (`platform/account.js:297`), but the observed landing is `#home` because a later redirect overrides it, and `tests/e2e-auth.js` (F31) asserts `#home`. The source line is misleading. Codex 02 should make the handler set `#home` directly so behaviour doesn’t depend on a redirect race (no security change).

## 4. Responsive adaptations versus regressions

Adaptations, all intended: single-column hero ≤960 px; preview below the CTAs on mobile; topbar collapses to menu / search / account / theme / AI Studio; Ask AI icon-only ≤600 px (after fix).
Regressions found: none on the homepage. Elsewhere: admin console overflow at 390 (PX-16).

## 5. Acceptance criteria for founder sign-off
1. Side-by-side with the founder reference at 1440×900: all 13 elements in §1 present, no element added or removed.
2. Topbar top = 0 at all 8 widths. Hero eyebrow-to-topbar gap matches the reference within ±8 px.
3. Admin and member both land on `#home`. Admin console reachable only by deliberate navigation.
4. No horizontal overflow at 320–1920.
5. Founder confirms in writing. Until then the status is **pending founder acceptance**.
