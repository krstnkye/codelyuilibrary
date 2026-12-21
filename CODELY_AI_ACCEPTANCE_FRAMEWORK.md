# Provider-independent AI acceptance

Keep three evidence classes separate:

1. Deterministic demo tests: schema validation, provenance, compatibility, safe paths, preview/export and cancellation contracts.
2. Simulated-provider tests: latency, malformed output, tool limits, cancellation, retry and outage behavior with synthetic adapters.
3. Authorized live-provider evaluation: relevance, grounding, clarification, quality and latency; never activate paid providers without approval.

Every result must identify provider/demo status, approved source IDs, framework compatibility and structured-output validation. Credentials remain server-side. Account isolation and cancellation are release gates.
