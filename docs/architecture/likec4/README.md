# Product architecture views

These LikeC4 sources model Holoself's existing public product boundaries. They complement the [architecture contract](../../architecture.md) and [three-level capability map](../../capabilities.md). The model is conceptual: components are responsibilities, not separate deployed services. Only current behavior appears in the views.

| View ID | Question | Text equivalent |
|---|---|---|
| `index` | How do consumers enter Holoself? | The owner uses CLI or Workbench; an AI client uses bounded STDIO MCP tools. Both reach the same context resolver. MCP does not approve changes. |
| `context` | How does approved knowledge reach a consumer? | Canonical self sources and grants feed policy-aware selection. A rebuildable local index assists retrieval. The resolver returns a bounded context result to the client. |
| `review` | How can project discoveries become durable knowledge? | Project artifacts supply contained evidence for pending proposals. The owner reviews through CLI or Workbench; proposal review applies an approved change to canonical self. |

Arrows show requests or information flow as labeled. They do not grant filesystem access. Canonical self and project artifacts have separate owners; the index, packets, and pending proposals are not alternate canonical stores. Access controls apply before retrieval results reach a consumer. The review view shows the linked-project path; desktop-client inboxes use the [separate review route](../../concepts/proposal-review.md#cross-space-review-inbox-and-batch-actions).

The model's `capabilities` metadata links responsibilities to stable `CAP-*` IDs. It is not a second capability catalog: coaching, migration, and other owner workflows remain described in their guides. Relationship labels and this table carry the meaning without relying on color.

## Validate and render

Run from the repository root with Node.js available. LikeC4 is documentation tooling, pinned here to **1.61.1**; these commands do not change package dependencies.

```bash
npx --yes likec4@1.61.1 validate --json --no-layout --max-warnings 0 docs/architecture/likec4
npx --yes likec4@1.61.1 export png --theme dark --outdir ../holoself-diagrams docs/architecture/likec4
```

PNG export requires the browser support reported by the LikeC4 CLI. The explicit dark theme keeps group headings readable in transparent PNG exports. Keep generated images and layout artifacts outside tracked source. Inspect every exported view for readable labels and uncrossed authority boundaries. Use `npx --yes likec4@1.61.1 serve docs/architecture/likec4` for interactive exploration.

`likec4.config.json` defines the isolated project scope; `specification.c4` defines the visual vocabulary; `model.c4` owns elements and relationships; `views.c4` selects small views. Update the owning guide and capability entry before changing a product claim. Validate with zero warnings after editing any DSL file.
