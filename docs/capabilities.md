# Product capability map

Holoself keeps approved personal knowledge local, grants bounded access to independent projects, and requires review before project discoveries change canonical self context. This map describes product outcomes, not repository tasks or deployment services.

The three levels are **area → capability family → capability**. IDs are stable references: retain them when wording changes and do not reuse retired IDs. Level 1 and 2 group their children; status applies to each Level 3 capability. **Available** means documented product behavior; **Conditional** means a stated runtime or integration prerequisite applies; **Planned** means roadmap work, not a delivered feature. Availability does not imply verification on every platform.

The linked product guides own behavior and limits. [LikeC4 views](architecture/likec4/README.md) show how the current capabilities cross authority and delivery boundaries.

## CAP-01 — Maintain reusable knowledge

| Level 2: family | Level 3: capability | Status | Owning source |
|---|---|---|---|
| CAP-01.01 Canonical knowledge | CAP-01.01.01 Initialize and organize a Markdown self root | Available | [Filesystem layout](reference/filesystem-layout.md) |
| CAP-01.01 Canonical knowledge | CAP-01.01.02 Track current, historical, and superseded knowledge; review cleanup plans | Available | [Knowledge lifecycle](concepts/knowledge-lifecycle.md) |
| CAP-01.02 Methods and reflection | CAP-01.02.01 Select public methods and keep private extensions separate | Available | [Contrib selection](architecture.md#contrib-selection) |
| CAP-01.02 Methods and reflection | CAP-01.02.02 Resume local coaching notes, chosen actions, and reported outcomes | Available | [Coaching](guides/coaching.md) |

Coaching history is separate from canonical context. It accepts supplied text and provenance; it neither runs a model nor imports document files directly.

## CAP-02 — Control context access

| Level 2: family | Level 3: capability | Status | Owning source |
|---|---|---|---|
| CAP-02.01 Project authorization | CAP-02.01.01 Link independent projects without copying canonical knowledge | Available | [Activated links](guides/activated-links.md) |
| CAP-02.01 Project authorization | CAP-02.01.02 Bind project lenses and constrain them with self-side grants | Available | [Project choices](concepts/lenses-and-privacy.md#project-choices) |
| CAP-02.02 Disclosure policy | CAP-02.02.01 Filter documents, claims, and fields by access and sensitivity | Available | [Lenses and privacy](concepts/lenses-and-privacy.md) |
| CAP-02.02 Disclosure policy | CAP-02.02.02 Require publication eligibility on public and restricted-host adapters | Available | [Document controls](concepts/lenses-and-privacy.md#document-controls) |

A lens name such as `public-voice` does not itself make material safe to publish. Receiving context does not authorize an external action.

## CAP-03 — Retrieve bounded context

| Level 2: family | Level 3: capability | Status | Owning source |
|---|---|---|---|
| CAP-03.01 Task context | CAP-03.01.01 Select task-relevant sources within a whole-packet budget | Available | [Packet size](concepts/context-efficiency.md#packet-size) |
| CAP-03.01 Task context | CAP-03.01.02 Inspect source provenance, restrictions, and context receipts | Available | [Context efficiency](concepts/context-efficiency.md) |
| CAP-03.02 Local search | CAP-03.02.01 Rebuild and search a deterministic self-only catalog | Available | [Indexing and search](guides/indexing-and-search.md) |
| CAP-03.02 Local search | CAP-03.02.02 Rank eligible content with local SQLite FTS5 | Conditional: runtime support | [Optional FTS5 engine](guides/indexing-and-search.md#optional-fts5-engine) |
| CAP-03.02 Local search | CAP-03.02.03 Add optional embeddings and vector search | Planned | [Roadmap](contributing/status-and-roadmap.md#lateroptional) |

Indexes are derived and rebuildable. Project-domain indexing belongs to the domain's own tools; Holoself retrieval indexes canonical self content. FTS5 requires unflagged `node:sqlite` and a successful FTS5 capability probe; otherwise retrieval uses the deterministic JSON engine. See the [runtime probe](../src/catalog/fts.mjs) and [engine and fallback tests](https://github.com/smota/holoself/blob/9ce6eeb076defff2a08eaf01df8739bc336f20ee/tests/fts-index.test.mjs).

## CAP-04 — Review durable changes

| Level 2: family | Level 3: capability | Status | Owning source |
|---|---|---|---|
| CAP-04.01 Discovery and evidence | CAP-04.01.01 Create pending proposals with contained project evidence | Available | [Proposal review](concepts/proposal-review.md) |
| CAP-04.01 Discovery and evidence | CAP-04.01.02 Inspect non-mutating overlap, conflict, and stale reports | Available | [Analysis commands](reference/cli.md) |
| CAP-04.02 Explicit decisions | CAP-04.02.01 Preview and approve, reject, defer, or supersede proposals | Available | [Preview, approval, and receipts](concepts/proposal-review.md#preview-approval-and-receipts) |
| CAP-04.02 Explicit decisions | CAP-04.02.02 Review grouped linked-space proposals with bounded batch actions | Available | [Cross-space review](concepts/proposal-review.md#cross-space-review-inbox-and-batch-actions) |

Approval requires a current preview and retains provenance and receipts. Desktop-client inbox proposals use a separate review route; they are not included in linked-space batch review.

## CAP-05 — Connect and operate locally

| Level 2: family | Level 3: capability | Status | Owning source |
|---|---|---|---|
| CAP-05.01 Consumer delivery | CAP-05.01.01 Serve bounded tools through local STDIO MCP | Conditional: configured client; support varies | [Local MCP](guides/local-mcp.md), [platform evidence](reference/platform-verification.md) |
| CAP-05.01 Consumer delivery | CAP-05.01.02 Configure startup instructions and generate reviewed snapshots | Available: consumer discovery varies | [Runtime adapters](guides/runtime-adapters.md), [link or export](guides/link-or-export.md) |
| CAP-05.01 Consumer delivery | CAP-05.01.03 Add further runtime adapters | Planned | [Roadmap](contributing/status-and-roadmap.md#lateroptional) |
| CAP-05.02 Owner operation | CAP-05.02.01 Inspect spaces, lenses, knowledge, and review in the local Workbench | Available | [Workbench tour](workbench/index.md) |
| CAP-05.02 Owner operation | CAP-05.02.02 Migrate existing material and inspect setup or link health | Available | [Migration](guides/migration.md), [link health](guides/activated-links.md) |

Generated adapter configuration is not proof of native discovery. MCP cannot approve proposals or write canonical self. There is no required hosted account, cloud service, or external AI dependency; see [safety guarantees and limits](trust/safety-guarantees.md).

## Maintenance

Update a capability's source and status when product behavior changes. Keep planned work labeled until its owning guide and validation evidence support availability. The FTS5 entry follows the current indexing guide; native-client claims remain limited to the platform verification matrix. The architecture model covers current boundaries only, so roadmap leaves do not appear as running components.
