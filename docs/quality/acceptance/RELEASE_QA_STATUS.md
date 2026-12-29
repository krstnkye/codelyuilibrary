# Codely release QA status

| Record | Current verdict | Evidence |
| --- | --- | --- |
| URC-02 integrated application | **ACCEPTED** at `adf30a8d3421a04548694cc9315dd1eb5c057bab` for the tested synthetic scope | [Independent integrated acceptance](URC02_INTEGRATED_ACCEPTANCE_adf30a8.md) |
| 30-day beta lifecycle | **REJECTED** at `c33604a6ccd0025806b481eef6cc2f1472ff31a0` | [Lifecycle evidence](BETA_30_DAY_APPLICATION_ACCEPTANCE_c33604a.md) · [Successful 14/14 same-revision restore](BETA_30_DAY_RESTORE_FOLLOWUP_c33604a.md) · [Targeted reacceptance requirements](BETA_30_DAY_TARGETED_REACCEPTANCE.md) |
| Render infrastructure | **BLOCKED** pending authorized restart and retention verification | [Readiness record](RENDER_READINESS_c33604a.md) |
| Controlled beta activation | **NOT READY** | [Decision gates](../urc01/CONTROLLED_BETA_GATES.md) · [Founder-localhost and intended-host checklists](RELEASE_ENVIRONMENT_VERIFICATION.md) · [Export scope verification](EXPORT_SCOPE_VERIFICATION.md) |
| Production | **HOLD** pending release gates and explicit founder approval | [Decision gates](../urc01/CONTROLLED_BETA_GATES.md) |

Keep Track B separate. Preserve the exact-SHA acceptance manifests. Proceed with a new application run when a change invalidates the prior evidence or a repaired beta SHA is published. Evaluate an authorized Render handoff separately from the application verdict.
