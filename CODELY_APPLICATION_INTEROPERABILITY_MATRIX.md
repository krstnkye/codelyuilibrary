# Codely application interoperability matrix

Candidate: `9cc93dc39f4a90b2b9398845d816ee56ddb7eea2`. This matrix describes actual connections, not page presence.

| From | To | Current behavior | Disposition | Evidence / dependency |
|---|---|---|---|---|
| Component Library | Preview | Registry source renders in opaque sandbox | Functional | `core/registry.js`, `core/sandbox.js`, E2E |
| Component Library | Customize / Remix | Supported controls modify scoped source | Functional, bounded | `core/customize.js`; unsupported controls must remain absent or labelled |
| Customize / Remix | Clipboard / HTML / ZIP | Same customized source flows to exports | Functional with representative parity tests | Per-recipe exhaustive acceptance remains open |
| Library / Search | Playground | Selected component and source are carried forward | Functional local workflow | Shared search/registry tests |
| Playground | Projects | Browser-local save path exists | Device-local / partial | Account persistence requires Project Core integration |
| Brand Kit | Preview / export | Supported fonts/tokens affect generated source | Functional local workflow | Private fonts/assets require authorized backend contracts |
| AI Studio | Registry / Knowledge Core | Approved resources and provenance are enforced | Functional deterministic path | Hosted provider requires configured server secret and live acceptance |
| AI Studio | Preview / export | Structured results use sandbox and validated paths | Functional deterministic/simulated path | Live-provider quality and durable result persistence open |
| Creator | Compiler / Quality Engine | Canonical project compiles and gates exports | Functional beta workflow | Full Smart Block provenance and cross-device persistence open |
| Creator | Account sync | Explicit revisions/conflicts are supported by shared contracts | Partial / environment-dependent | Production PostgreSQL adapters not active in this candidate |
| Website/Funnel Creator | Agent Pack | Backend archive contract exists | Partial | UI/resource-backed end-to-end acceptance remains incomplete |
| Professional Client Mode | Revisions / handoff | Contract and backend foundations exist | Partial | Complete authorized client UI and live persistence acceptance pending |
| Platform guides | External platforms | Manual instructions/code export only | Guide, not native integration | No verified native Systeme.io, HighLevel, WordPress, Shopify, Webflow, ClickFunnels or Kartra connection |

Primary journey gate: Discover -> Preview -> Customize -> Save -> Reopen -> Export must be rerun on the exact integrated commit and exported artifacts inspected independently.
