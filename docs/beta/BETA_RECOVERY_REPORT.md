# Beta infrastructure recovery report

## Provenance

| Source | Commit | Recovered purpose |
|---|---|---|
| `beta/private-preview-7day` | `8c333b1` | Original server guard, beta notice, invitation generator, preflight and tests |
| `beta/private-preview-7day` | `adbbfdc` | Security/deployment findings and removal of obsolete commercial messaging |
| `codex/beta-30-day-extension-prep` | `75b6eff` | Configurable maximum window, individual extensions and record-preservation intent |
| Current integration base | `f31e527` | Protected-main development protocol and current JSON authentication architecture |

The old branch diverges from current `main` at `067625c` and contains unrelated UI, recipe, generated Knowledge and deployment changes. It was not merged or cherry-picked wholesale.

## Semantic adaptations

- Kept beta disabled unless `CODELY_BETA=1`.
- Kept the isolated synthetic directory, invitation hashes, time gates, noindex, closed signup, demo AI, internal-file protection and external feedback link.
- Replaced destructive boot-time account recreation with additive synchronization. Claimed tester UUIDs, hashes, profiles and administrators survive restarts and authorized extensions.
- Changed invitation accounts to the existing temporary-password flow: the invite code expires and first sign-in requires the tester's own password.
- Preserved the current admin authentication architecture. Beta admins are created interactively in the isolated store; role-protected listing, disable/enable and reset remain available. Public/commercial member creation, approval and renewal are closed.
- Removed the old automatic `0.0.0.0` host selection. Network exposure now requires an explicit configuration and separate approval.
- Did not recover `render.yaml`, automatic deployment settings, pricing/navigation rewrites or generated registry/Knowledge files. Public deployment remains prohibited.

## Acceptance boundaries

Automated tests cover fail-closed configuration, founder/provider/payment isolation, invitation and access dates, admin preservation, tester UUID/profile preservation, revocation without deletion, public registration closure, role-protected administration, first-password activation and current-auth compatibility.

Actual public hosting, TLS, remote availability, physical tester invitations, real feedback collection and owner activation remain untested and unauthorized.
