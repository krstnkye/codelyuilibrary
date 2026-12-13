# Claude reduced-motion handoff

The full inventory is `qa/agent03/reduced-motion-inventory.json`; the targeted acceptance is `qa/agent03/motion-regression.cjs`. Do not simply flip metadata. Review the 197 records lacking a component-level fallback, prioritize scroll reveal/cursor/magnetic interactions, preserve content visibility, and add scoped `prefers-reduced-motion` behavior to source and exports. The five records already containing fallbacks need metadata reconciliation after review.
