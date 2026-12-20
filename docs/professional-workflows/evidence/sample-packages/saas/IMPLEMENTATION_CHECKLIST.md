# Implementation checklist — Ledgerline

Tick an item only when every acceptance criterion under it passes. Record evidence (command output, screenshot path, date) next to the tick.

- [ ] **S1** Confirm brief, objectives and content inventory
  - [ ] Client approved objectives and sitemap in writing.
  - [ ] Content and assets owner named for each page.
- [ ] **S2** Set up project and design tokens
  - [ ] Tokens file defines colours, type, spacing, radius, motion.
  - [ ] Repository has README with run instructions; no secrets committed.
- [ ] **S3** Generate base pages with Codely Creator (signal-saas) and export
  - [ ] Exported ZIP opens over HTTP with no console errors.
  - [ ] Planning text (objectives, internal notes) does not appear in page copy unless deliberately written as copy.
- [ ] **S4** Fill remaining sections from recommended library components
  - [ ] Every section in the sitemap is present.
  - [ ] Components restyled through tokens, not hard-coded colours.
- [ ] **S5.1** Implement: Application data, API and permissions
  - [ ] Feature works for the journeys that need it.
  - [ ] Loading, empty and error states are handled.
- [ ] **S5.2** Implement: Approval queue with bulk approve
  - [ ] Feature works for the journeys that need it.
  - [ ] Loading, empty and error states are handled.
- [ ] **S6.1** Connect: Authentication and sessions
  - [ ] Credentials live in environment configuration only.
  - [ ] Failure path shows a helpful error and never claims success.
- [ ] **S7** Accessibility, responsive and performance pass
  - [ ] Testing list in BLUEPRINT.md completed and recorded.
- [ ] **S8** Handover
  - [ ] README, AGENTS.md and checklist updated with what is done and what is not.
