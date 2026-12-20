# Codely proposed 30-day beta experience plan (Workstream 12)

**Status: proposal only.** This plan does not authorize a change to beta duration, participant access, expiry logic, account records, the frozen beta (`beta/private-preview-7day` `adbbfdc`, 7-day cap) or any deployment. Codex 02 owns the technical implementation (prep branch `codex/beta-30-day-extension-prep` `75b6eff`, not accepted). Codex 01 owns release coordination. The founder must authorize before any real access changes. Production remains **HOLD**.

## 12.1 Objectives and how each is measured

| Objective | Signal (voluntary, no sensitive data) | Tasks |
|---|---|---|
| First-use experience | Self-reported ease (1–5) after Day 1. Free-text “what confused you first?” | T1–T3 |
| Beginner success | % who report completing “find → customize → export” unaided | T3 |
| Component discovery | Searches that found what they wanted (yes/partly/no) | T4, T5 |
| Customization accuracy | “Did your exported code match the preview?” | T6 |
| AI usefulness | Per-answer 👍/👎 plus optional reason (demo mode stated) | T9 |
| Project organization | Saved ≥1 project? Re-found it on return? | T8, T14 |
| Export usability | Used the export in a real tool? Which (page builder / framework)? | T7, T12 |
| Interface consistency | Bug reports tagged “Visual inconsistency” | all |
| Reliability over repeated use | Reports tagged Functional/Performance per week | T13 |
| Professional workflow value | Would use it for client work? (yes/maybe/no + why) | T11, T12 |

## 12.2 Schedule

| Days | Focus | Suggested tasks (see tester guide) | Checkpoint |
|---|---|---|---|
| 1–3 | Onboarding, first impressions, basic discovery, first customization and export | T1 sign in · T2 explore Home · T3 find, customize and download one component | Day-3 first-impressions form (5 questions) |
| 4–7 | Exploration, navigation, search, repeated customization | T4 search by goal · T5 browse categories/filters · T6 customize three components and compare exports | Week-1 pulse (3 questions) |
| 8–14 | Projects, AI workflows, brand kits/design systems, module interoperability | T8 create a project · T9 AI Studio Generate/Remix (demo) · T10 create a Brand Kit and see variants | **Mid-beta assessment** (Day 14) |
| 15–21 | Professional and client workflows, handoff, practical use | T11 build a page in Create · T12 export and use in your real tool · T7 platform paste guide | Week-3 pulse |
| 22–27 | Long sessions, reliability, returning user, advanced features | T13 one 60-minute session · T14 return after 2+ days and continue · T15 try Motion Studio / Gradient Maker / Playground | Week-4 pulse |
| 28–30 | Final feedback, blockers, satisfaction, readiness | Review open reports · **Final questionnaire** | Findings triage → readiness recommendation |

Note: Agent Packs and client mode are **not available**, so the Days 8–14 and 15–21 tasks exclude them. Tell testers this up front.

## 12.4 Feedback classification and routing

| Category | Definition | Routed to |
|---|---|---|
| Functional defect | Something doesn’t work as described | Codex 02 (app) · Claude 01 (single component) · Codex 01 (sign-in/accounts/server) |
| Accessibility issue | Keyboard, screen reader, contrast, zoom, motion | Codex 02 (shared) · Claude 01 (component) → Codex 03 verifies |
| Performance issue | Slow load, search lag, freezes | Codex 02 |
| Confusing interaction | Works, but the tester didn’t understand it | Claude 02 |
| Missing guidance | Needed help text, instructions or explanation | Claude 02 |
| Visual inconsistency | Looks off-brand, misaligned or different from similar screens | Claude 02 (spec) → Codex 02 / Claude 01 |
| Feature request | Something new | Founder (prioritization) via Claude 02 log |
| Unsupported workflow | Tester expected something Codely doesn’t claim to do | Claude 02 (messaging check) |
| Security concern | Anything about accounts, data exposure or suspicious behaviour | **Codex 01 immediately**. Do not post publicly |

Triage cadence: daily during Days 1–3, then twice weekly. Codex 03 verifies every fix before closure.

## 12.5 Boundaries (unchanged)
No automatic access extension · no account-record edits · no expiry-logic change · no frozen-beta change · no deployment. Founder authorization is required, and is recorded by Codex 01, before any 30-day access exists.

## Pre-beta product fixes recommended (from the register)
Must before a 30-day beta: PX-01 (pricing/Free claims), PX-02 (Copy after customize), PX-03 (Ask chat context) or hide the local chat’s recipe suggestions on component pages, PX-13 (non-blocking intro). Should: PX-04, PX-07/08, PX-11, PX-16, PX-17.
