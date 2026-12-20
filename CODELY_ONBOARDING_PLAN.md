# Codely first-time user onboarding plan

Revision evaluated: `dbb15f6`. Status: **design proposal** for founder review. Codex 02 owns implementation of shared shell, Home and routing. Claude 02 owns copy and acceptance of the experience. No tours, no forced tutorials, no blocking modals.

## 1. What a new member meets today

1. Sign-in card (public `#home`). No product explanation, which is acceptable because members arrive by invitation.
2. **Blocking boot intro**: a full-screen terminal animation ("$ codely init --lab… Enter the Lab") with Skip intro and Simple mode (evidence `02-first-signin-intro-1440.png`). The app is unusable until it is dismissed (PX-13).
3. Home: hero search plus "Explore Components" and "Open AI Studio", a featured grid, "What Codely does", "How it works" (Discover, Customize, Test, Export), an AI Studio demo, framework list and a **pricing teaser** (PX-01).
4. A 44-item sidebar (PX-05) and a floating "Ask AI" button.

Nothing asks what the person wants to do, Create is not offered from Home (PX-41) and no first task is suggested.

## 2. Principles

- **Value before explanation.** The first screen after sign-in must let someone start real work in one click.
- **Ask one optional question, never more.** The answer only re-orders suggestions. Skipping is the default.
- **Teach at the moment of need**, with one-line hints that appear once and then disappear.
- **Honesty about limits** (device-local saving, demo AI) at the point where it matters, not in a wall of text.
- **Nothing blocks.** Every hint is dismissible with Esc and never traps focus. Reduced motion is respected.

## 3. The onboarding flow

### Step 0: Welcome moment (replaces the blocking boot intro)
- Keep the brand animation, but play it **inline in the Home hero** once (≤ 2 s, skipped entirely with reduced motion). Keep "Replay intro" in Settings.
- If the founder wants to keep the terminal moment, make it non-modal: it auto-dismisses when the animation ends and any key or click skips it. Acceptance: no interaction blocked for more than 2 s.

### Step 1: "What are you here to do?" (optional, on Home, first visit only)
A single card at the top of Home, which can be closed:

> **Welcome to Codely. What would you like to do first?**
> [Build a website or funnel] [Find a component for my site] [Bring designs into my AI coding tool] [Just look around]

| Choice | Takes them to | First-task card shown |
|---|---|---|
| Build a website or funnel | `#create` | "Pick a kit, enter your name and open the editor. You can export the whole site as a ZIP." |
| Find a component | `#components` with the search focused | "Search by what you need, e.g. 'pricing section'. Open one, change a colour, then Download ZIP." |
| Bring designs into my AI tool | `#prompts` (agent guide tab) | "Copy a brief into Cursor, Claude Code or any AI coding tool. Codely 2050 has full-site blueprints." |
| Just look around | stays on Home | none |

Stored in localStorage as a preference (new key, e.g. `codely-purpose`, per AGENTS.md key rules). It only re-orders Home sections and the "Start here" card. It never hides navigation.

### Step 2: Start-here card (Home, until the first export)
A compact checklist, generated from real events and never faked:

1. Open a component or a kit ✓ when a detail or creator route opens
2. Make it yours ✓ after any Customize or editor change
3. Check it ✓ after "Run accessibility check" or opening the quality review in Create export
4. Export it ✓ after Copy, Download or ZIP
5. Ask Codely for help (optional) ✓ after the first chat message

It disappears after step 4 (with a one-line "You've exported your first piece. Find it again in Projects."), or when dismissed.

### Step 3: Moment-of-need hints (one each, shown once)

| Moment | Hint (copy) | Depends on |
|---|---|---|
| First customization on a component | "Your changes are in **style.css**. Use **Download ZIP** to get every file, or Copy all files." | PX-02 fix |
| First Copy of HTML/CSS/JS | "Pasting into a page builder? See the **paste guide** for Systeme.io, WordPress and others." | — |
| First time choosing a format | "Not sure? **HTML/CSS/JS** works almost everywhere, including page builders." | — |
| First Create export | "Open **index.html** in your browser to preview. **DESIGN.md** explains the design system. Give the whole folder to a developer or your AI coding tool." | PX-33 README |
| First Create save | "Saved in this browser. It also appears in **Projects**." | PX-29 |
| First AI Studio visit | "Demo mode: results come from the Codely library. Nothing leaves your browser." (already present, keep) | — |
| First Codely 2050 visit | "These are **blueprints for AI coding tools**. Customize, then **Get build prompt** and paste it into your agent." | PX-35 copy |

### Step 4: Ask Codely as the safety net
- The floating chat must open with three page-aware suggestions (e.g. on a component: "Change the colours", "Paste this into WordPress", "Explain this code"), each linking to the existing panel or guide. Depends on PX-03 and PX-34.
- One name: **Ask Codely** (PX-04).

### Step 5: Export success
- After any export, a toast with one next step: "Downloaded. Next: open the README" or "Copied. Paste guide →".
- Learn lesson 01 linked from the toast for builder users (PX-27).

## 4. What not to build
- No multi-step product tour, coach marks on every control, or video gate.
- No onboarding email sequence or "complete your profile" step.
- No purpose question that changes permissions or hides features.

## 5. Success measures (beta)

| Measure | Target | Source |
|---|---|---|
| Testers who complete a first export within 10 minutes of first sign-in | ≥ 70% | Self-report form Day 1, plus optional local event counter if Codex 01 approves |
| Testers who skip the purpose question | Recorded, not targeted | Same |
| "I didn't know what to do first" in Day-1 form | ≤ 20% | Day-1 form |
| Beginners who get customized code into a builder | ≥ 60% | Scenario S2 |

## 6. Implementation hand-off

| Item | Owner | Size | Depends on |
|---|---|---|---|
| Non-blocking welcome (Step 0) | Codex 02 | S | Founder decision on the terminal intro |
| Purpose card + start-here checklist (Steps 1–2) | Codex 02, copy by Claude 02 | M | — |
| Moment-of-need hints (Step 3) | Codex 02 | M | PX-02, PX-29, PX-33 |
| Page-aware chat suggestions (Step 4) | Codex 02 | M | PX-03, PX-34 |
| Copy deck for all strings above | Claude 02 | — | Delivered in this document |

Acceptance (Codex 03): a new synthetic member reaches a first export with no blocking dialog. All hints can be dismissed with the keyboard and announced politely. Reduced-motion mode shows no animation. No hint reappears after dismissal. All three themes and 360 px are checked.
