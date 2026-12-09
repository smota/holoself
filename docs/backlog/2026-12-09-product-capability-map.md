# 2026-12-09 — Product capability map and architecture views

## Goal

Give contributors a three-level product capability map and small, validated LikeC4 views of existing authority, retrieval, and review boundaries. Track the work in [issue #148](https://github.com/smota/holoself/issues/148). Runtime behavior, dependencies, private context, and new integrations are outside scope.

## Decisions

- Stable `CAP-*` identifiers describe product outcomes at area, family, and capability levels.
- Owning public guides determine availability; planned integrations and embeddings remain labeled as roadmap work.
- LikeC4 sources live under `docs/architecture/likec4`; the existing architecture document remains the narrative contract.
- Pin documentation tooling to LikeC4 1.61.1 without a package dependency. Export generated diagrams outside tracked source.
- Use only public product sources. Validate the DSL with zero warnings, inspect diagrams, check links, and run the local repository gate.

## Cross-repo order

### B-01 — Map product capabilities (`holoself`)

- **Goal**: Document three levels, stable IDs, status, and owning-source links.
- **Depends**: none.

### B-02 — Model architecture and connect navigation (`holoself`)

- **Goal**: Add small LikeC4 views, accessible explanations, and reproducible validation instructions.
- **Depends**: B-01.

### B-03 — Verify the documentation change (`holoself`)

- **Goal**: Complete diagram validation, independent review, and the repository gate before delivery.
- **Depends**: B-02; reviewed test-runner repair in [#147](https://github.com/smota/holoself/pull/147).
