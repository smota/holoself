# Status and roadmap

Current version: 0.12.1. Install the npm package as `holoself-ai`, or run the product directly from a repository checkout.

## Available

- Markdown self root and declarative skill
- Project metadata links and setup inspection
- Whole-person lenses and privacy filtering
- JSON and packet adapters
- Proposal approval/reject/defer lifecycle
- Deterministic local index and search
- Optional local SQLite FTS5 ranking when the runtime supports it ([engine details](../guides/indexing-and-search.md#optional-fts5-engine))
- Non-mutating overlap/conflict/stale reports
- Migration, packet export, and legacy live mount
- Project-bound local STDIO MCP with seven bounded tools and collision-aware client configuration

## Next

- Improve setup recommendations and generated-view reproducibility
- Expand validation and integration fixtures
- Complete the remaining native MCP retrieval and failure-path matrix before considering MCP the cross-platform default
- Add documentation-derived CLI checks
- Improve field-level privacy authoring

## Later/optional

- Local embeddings/vector search
- Richer Obsidian/Claude integration
- Additional runtime adapters

## Not planned as required foundation

- Hosted account or mandatory cloud service
- External AI dependency
- Hidden canonical database
- Automatic publication
- Silent self updates

Roadmap changes must preserve principles in [../concepts/principles.md](../concepts/principles.md).
