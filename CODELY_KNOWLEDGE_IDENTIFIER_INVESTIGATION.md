# Knowledge Core identifier investigation

The public snapshot contains IDs `ai` and `playground` twice, but their keys are distinct:

- `product:ai` and `documentation:ai`
- `product:playground` and `documentation:playground`

The implementation uses `resource.key` and `resourceByKey` for Knowledge Core, relations, AI tools and grounding. `resourceByKey` contains both records without overwrite. Component and AI source grounding use `component:<id>` and component `byId`, so these collisions do not currently change component provenance or export retrieval.

The generated public index also exposes a non-unique `id` field. Any consumer using `id` alone can become ambiguous. This is a compatibility risk, not currently a proven runtime defect.

## Recommendation

Do not rename existing IDs. Preserve composite keys as canonical, add a regression assertion that every resource key is unique and that duplicate bare IDs are only allowed across distinct types, and expose/consume `key` for all Knowledge retrieval and saved references. If a future API requires globally unique IDs, add a versioned alias map rather than silently renaming records.
