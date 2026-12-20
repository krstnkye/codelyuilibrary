# Codely controlled beta plan

Status: **plan only**. This document does not grant access, change expiry, create accounts or deploy anything. The founder authorizes the cohort and duration. Codex 01 owns beta infrastructure and release. Codex 03 owns independent acceptance. Claude 02 owns the tester experience, scenarios, feedback triage and the product readiness verdict. Production remains **HOLD**.

This plan supersedes `CODELY_30_DAY_BETA_EXPERIENCE_PLAN.md` and `CODELY_BETA_FEEDBACK_TEMPLATES.md` on `claude/claude02-product-experience` (`0c1d0da`). Their content is folded in here. Existing infrastructure it builds on: beta mode `server/beta.js` and `docs/beta/*` on `beta/private-preview-7day` (`adbbfdc`), the 30-day preserved-access prep on `codex/beta-30-day-extension-prep` (`75b6eff`) and the Google Form builder `docs/beta/feedback-form.gs`.

## 1. Three kinds of evidence (never mixed)

| Type | What it is | Who produces it | How it is labelled in reports |
|---|---|---|---|
| **A. Automated walkthrough** | Scripted browser runs and test suites against an exact revision (unit, e2e, Codex 03 acceptance, Claude 02 workflow scripts) | Codex 03, Codex 02, Claude 02 | "AUTOMATED · <revision> · <script>" |
| **B. Simulated user evaluation** | An agent or team member reasoning as a persona (the [journey matrix](CODELY_USER_JOURNEY_MATRIX.md)) | Claude 02 | "SIMULATED · persona · not a real user" |
| **C. Human tester feedback** | What invited people did and said, from forms, bug reports and sessions | Testers via the founder | "HUMAN · tester ID · date" |

A readiness claim may cite A and B as context, but **only C can show that real users can do something**. No report may describe A or B as user feedback.

## 2. Entry criteria (before the first invitation)

| # | Gate | Owner | Status today |
|---|---|---|---|
| E1 | Beta mode on the beta candidate: invite-only, expiry, admin and sign-up closed, demo AI, no founder data (PX-36) | Codex 01 → Codex 03 | **BLOCKED**: not on `dbb15f6` or `main` |
| E2 | Engineering P0s closed or waived by the founder (auth retry race DEF-013, see `CODELY_BETA_TECHNICAL_READINESS.md` on `9fd5397`) | Codex 01/02 → Codex 03 | Repair on `dbb15f6`, acceptance pending |
| E3 | Product P0 = none other than PX-36. P1 trust items fixed: PX-01 (pricing/"Free"), PX-02 (Copy), PX-34 (wrong chat instructions) | Codex 02 | Open |
| E4 | Tester guide, invitation, feedback form and bug template final and approved | Claude 02 → founder | Drafts in this commit |
| E5 | Data handling stated: what is stored, where, how to delete, who reads feedback | Codex 01 + founder | Partly in `docs/beta/BETA_README.md` |
| E6 | Rollback and pause procedure rehearsed (switch off invites, revoke all sessions) | Codex 01 | Not rehearsed |
| E7 | Founder approval of cohort, duration and this plan | Founder | Pending |

## 3. Tester profiles and recruitment

### 3.1 Criteria
Everyone: adult, consents to the tester guide, can spend ≥ 2 hours over the period, uses a desktop or laptop browser (Chrome, Edge, Firefox or Safari), agrees not to share access or screenshots publicly. No payment details are collected. No client-confidential material.

| Profile | Must have | Nice to have | Screen out |
|---|---|---|---|
| P-BEG Beginner | Has built or wants to build a page in a builder (Systeme.io, Wix, WordPress…). Can't write code | Runs a small business or creator brand | Professional developers |
| P-VIBE Vibe coder | Uses an AI coding tool (Cursor, Claude Code, Copilot, Lovable, Bolt, v0…) at least weekly | Has shipped a small app | Never used an AI coding tool |
| P-DEV Frontend developer | ≥ 2 years HTML/CSS/JS plus React or Next.js | Accessibility experience | — |
| P-FUN Funnel / web designer | Builds landing or funnel pages in a page builder for themselves or clients | Systeme.io, HighLevel or ClickFunnels user | — |
| P-FRE Freelancer | Delivered ≥ 2 client websites in the last year | Uses a brand kit/style guide per client | — |
| P-AGY Agency | **Not recruited in the first cohort**. Multi-user and client features don't exist yet | — | — |

At least one tester across the cohort should rely on keyboard-only or a screen reader, if one can be recruited with consent. Otherwise accessibility stays "unverified with assistive technology".

### 3.2 Recommended initial cohort (Cohort 1)

| Seat | Profile | Count | Why |
|---|---|---|---|
| 1–2 | P-BEG | 2 | Highest risk of confusion. Tests onboarding, Copy, Create export |
| 3–4 | P-VIBE | 2 | Strongest product fit. Tests briefs, 2050 prompts, ZIP README |
| 5 | P-DEV | 1 | Code quality, framework fidelity, accessibility |
| 6 | P-FUN | 1 | Create funnels, Templates packs, platform guides |
| 7 | P-FRE | 1 | Client workflow, brand kits, deliverables |
| **Total** | | **7** | Matches the existing beta mode cap (`testerNN@beta.codely`) |

Cohort 2 (optional, only if the exit criteria for Cohort 1 pass): +5 to 8 testers weighted to the profile with the most unresolved findings.

### 3.3 Recruitment
The founder recruits from their own network. Claude 02 supplies the invitation (`docs/beta/TESTER_INVITATION.md` on the beta branch, updated from [the tester guide](CODELY_BETA_TESTER_GUIDE.md)). Screening is a 4-question form: role, tools used weekly, builder/framework used, available hours. Nothing sensitive.

## 4. Schedule

| Phase | Length | Who | Purpose | Exit |
|---|---|---|---|---|
| 0 Dry run | 2 days | Founder plus Codex 03 on the exact beta revision | Run every scenario once with synthetic testers. Evidence type A. | All scenarios completable. No P0 |
| 1 Cohort 1 | 7 days (current beta-mode cap) | 7 testers | First use, core workflows | §9 continue criteria |
| 1b Fix window | 3–5 days | Codex 02/01, Claude 01 | Fix P0/P1 from Cohort 1. No new features | Codex 03 accepts the fixes |
| 2 Extended (optional) | up to 21 days | Cohort 1 (opt-in) + Cohort 2 | Returning use, projects, client work | §10 release acceptance |

A 30-day single period is possible with the `75b6eff` extension once it is accepted and the founder authorizes it. This plan recommends 7 + 21 days because it gives a fix window before the long-running tests.

## 5. Beta testing scenarios

Each scenario has a success definition that the tester can judge themselves.

| ID | Scenario | Profiles | Steps (tester-facing) | Success = | Watch for |
|---|---|---|---|---|---|
| S1 | First 10 minutes | All | Sign in, look around, say what you think Codely is for, do whatever seems first | Tester can describe Codely in a sentence and starts a task without asking | Intro gate, sidebar overload |
| S2 | Customize and use a component | BEG, FUN, DEV | Find a component you'd use, change its colour, get the code into your builder or project | The customized component works in their own tool | PX-02 Copy, format choice |
| S3 | Build a website with Create | BEG, FRE, FUN | Pick a kit, make it about your business, export, open the result | Exported site opens and looks like the editor | PX-30, PX-33 |
| S4 | Build a funnel | FUN, FRE | Create › Funnels or Templates › packs. Build an opt-in or launch funnel | 3 connected pages exported. Tester knows the form isn't connected | PX-31, two paths |
| S5 | Hand off to an AI coding tool | VIBE, DEV | Use the Implementation brief, a component ZIP or a Create package in your agent | The agent produced working code from Codely's output | PX-40 |
| S6 | Codely 2050 | VIBE, FUN | Pick an experience, customize, take the prompt to your AI tool | Tester understood it's a blueprint and got a result | PX-35 |
| S7 | Organize work | FRE, FUN | Create a brand kit, a project, a collection. Come back another day and continue | Tester finds their work again | PX-29 |
| S8 | Client delivery | FRE | Build something for a (real or imagined) client and prepare what you'd send | Deliverable they'd be comfortable sending | Brand kit → Create gap |
| S9 | Get help | All | When stuck, use Ask Codely, Learn or the guides | Help answered the actual question | PX-03, PX-34 |
| S10 | Accessibility (optional) | DEV, any AT user | Use Codely with keyboard only or a screen reader for 15 minutes | Core path possible | Codex 03 open a11y items |

## 6. Feedback instruments

### 6.1 Day-1 first-impressions form (5 questions, 3 minutes)
1. In one sentence, what is Codely for? (free text)
2. How easy was it to get started? (1 very hard – 5 very easy)
3. What did you try first, and did it work? (free text)
4. Was anything confusing in the first 10 minutes? (free text)
5. Did you export or copy anything? (yes / tried but failed / no)

### 6.2 Scenario check-in (after each scenario, 1 minute)
- Scenario ID · Completed? (yes / partly / no) · Time spent (approx.) · Ease (1–5) · "What got in the way?" (optional)

### 6.3 End-of-phase questionnaire
1. Overall ease (1–5) and usefulness (1–5)
2. Which parts did you use? (checklist of modules)
3. Most useful part, and why
4. Most confusing part, and why
5. Did the exported code work where you used it? (yes / with fixes / no / didn't try) + where
6. Would you use Codely for real work? (yes / maybe / no) + why
7. Was anything missing that you expected? (free text)
8. How likely are you to recommend Codely to someone like you? (0–10)
9. Anything else?

The existing `docs/beta/feedback-form.gs` builds the Google Form. Claude 02 will update its questions to match 6.1–6.3 when Codex 01 ports beta mode, so the form and the deployed revision change together.

### 6.4 Bug report template
```
Title: <what went wrong, in a few words>
Where: <page or URL after the #, e.g. #component/highlighted-pricing-card>
What I did: 1. … 2. … 3. …
What I expected:
What happened instead:
Screenshot: <attach if you can; crop out anything private>
Browser and device: <e.g. Chrome on Windows laptop, Safari on iPhone>
Theme: Dark / Midnight / Light   ·   How often: every time / sometimes / once
How bad: I'm blocked / I found a workaround / it's cosmetic
```
Security or account issues (someone else's data, sign-in oddities): **don't use the form**. Message the founder directly.

### 6.5 Feature feedback template
```
I was trying to: <goal>
I expected Codely to: <capability>
What I did instead: <workaround or gave up>
How important is this for you: must have / nice to have / curious
```

## 7. Feedback classification and routing

| Category | Definition | Severity scale | Routed to | Verifier |
|---|---|---|---|---|
| Functional defect | Doesn't work as described | S1 blocker · S2 major · S3 minor | Codex 02 (app) · Claude 01 (single component) · Codex 01 (sign-in, accounts, server, beta mode) | Codex 03 |
| Accessibility issue | Keyboard, screen reader, contrast, zoom, motion | S1–S3 | Codex 02 (shared) · Claude 01 (component) | Codex 03 |
| Performance | Slow, freezes, heavy | S1–S3 | Codex 02 | Codex 03 |
| Confusing interaction | Works, but the tester misunderstood it | Frequency × impact | Claude 02 (copy/IA spec) → Codex 02 | Claude 02 |
| Missing guidance | Needed instructions that weren't there | Frequency | Claude 02 | Claude 02 |
| Visual inconsistency | Off-brand or misaligned | S3 | Claude 02 spec → Codex 02 / Claude 01 | Codex 03 |
| Unsupported workflow | Expected something Codely doesn't claim | Frequency | Claude 02 (messaging check), founder (scope) | — |
| Feature request | Something new | Votes + profile | Founder, logged by Claude 02 | — |
| Security / privacy | Data exposure, account oddities | Always S1 | **Codex 01 immediately**, founder informed | Codex 03 |

Triage: daily in Cohort 1, twice weekly in Phase 2. Every item gets an ID `BETA-<n>`, the evidence type (C), the tester's profile code (never their name in the repo), category, severity, owner and status. The triage log lives outside Git, in the founder's form responses sheet. The repo only gets anonymized, aggregated findings.

## 8. Success metrics

| Metric | Target to continue (Cohort 1) | Target to release (end of Phase 2) | Source |
|---|---|---|---|
| Testers who complete S1 without asking for help | ≥ 5 of 7 | ≥ 80% | Day-1 form |
| First export within the first session | ≥ 5 of 7 | ≥ 85% | Day-1 form Q5 |
| S2 success (customized component works in their tool) | ≥ 4 of 6 attempts | ≥ 80% | Check-ins |
| S3 or S4 success (site/funnel exported and opens correctly) | ≥ 3 of 5 attempts | ≥ 80% | Check-ins |
| S5 success (AI hand-off produced working code) | ≥ 2 of 3 attempts | ≥ 75% | Check-ins |
| Average ease rating | ≥ 3.5 / 5 | ≥ 4.0 / 5 | Check-ins |
| "Would use for real work": yes or maybe | ≥ 5 of 7 | ≥ 80% | End questionnaire |
| Open S1 functional or security defects | 0 at phase end | 0 | Triage log |
| Open S2 defects on core paths (S1–S5) | ≤ 3 with workarounds | 0 | Triage log |
| Data or security incidents | 0 | 0 | Codex 01 |

Small numbers: with 7 testers these are signals, not statistics. Report raw counts ("5 of 7"), never percentages alone.

## 9. Pause, stop and continue criteria

**Pause immediately** (Codex 01 disables invites and, if needed, revokes sessions; founder informed within the hour):
- any suspected exposure of another person's data, credentials or founder data
- the beta revision differs from the accepted revision
- an S1 defect that blocks sign-in or loses tester work for 2 or more testers
- the demo-AI guard fails and an external provider is called

**Stop the beta early:**
- a security issue that can't be fixed and re-accepted within 5 days
- fewer than 3 of 7 testers can complete S1 + S2 after the fix window (the product isn't ready for beta and needs a redesign pass first)
- the founder decides to stop

**Continue to Phase 2** only if: all §8 Cohort 1 targets are met or have an accepted plan, 0 open S1, Codex 03 has accepted every fix made in Phase 1b, and the founder approves.

## 10. Release acceptance criteria (beta → wider release candidate)

All must hold, each with named evidence:
1. Every §8 "release" target met with **human evidence (type C)**.
2. 0 open S1 and S2 defects on S1–S5. S3 defects triaged with owners.
3. Codex 03 independent acceptance of the exact release revision (unit, e2e, auth, accessibility matrix, cross-browser including Firefox and Safari, performance).
4. Product P1s in [the roadmap](CODELY_PRODUCT_ROADMAP.md) closed or explicitly deferred by the founder.
5. Data handling, backup and deletion path documented and rehearsed (Codex 01).
6. Founder sign-off recorded. Until then production stays **HOLD**.

## 11. Reporting

- Weekly: one-page status in the beta thread with counts per category, top 5 confusing moments (type C quotes, anonymized) and fixes accepted.
- End of phase: readiness report stating, for each metric, the evidence type and raw counts.
- Claude 02 never reports simulated findings as tester results. If a scenario had no human attempts, it is reported as "not tested by humans".
