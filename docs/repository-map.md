# Repository map

Holoself ships a dependency-free Node.js CLI, local MCP server, local Workbench UI, declarative skill, schemas, templates, and synthetic default contrib library (`holoself-ai` on npm).

Product runtime code (`bin/`, `src/`, `web/`) never imports from retired framework directories (`lib/`, `adapters/`, `roles/`, `.agentflow/`). That boundary and this map are verified by `tests/repository-boundary.test.mjs`.

## Top-level directory and file classification

| Top-level path | Classification | Purpose and ownership |
|---|---|---|
| `bin/` | Product | Shipped CLI entrypoint (`bin/holoself.mjs`). |
| `src/` | Product | Shipped product runtime modules (CLI, context, lenses, links, catalog/index, search, proposals, coaching, local STDIO MCP server, Workbench HTTP server). Zero external runtime imports. |
| `web/` | Product | Shipped local Workbench browser application (`web/index.html`, `web/app.mjs`, `web/styles.css`). |
| `contribs/` | Product | Shipped synthetic/public default framework library (`contribs/catalog.json`, `contribs/default/`). |
| `templates/` | Product | Shipped Markdown and configuration seed templates used by `holoself init` and project links. |
| `package.json` | Product | npm package manifest (`holoself-ai`), `files` allowlist, and verification scripts. |
| `pnpm-lock.yaml` | Product tooling | pnpm dependency lockfile for reproducible installs; not shipped in the npm package. |
| `README.md` | Product | Shipped package and repository overview. |
| `CHANGELOG.md` | Product | Shipped release history. |
| `PRIVACY.md` | Product | Shipped privacy policy. |
| `LICENSE` | Product | Shipped MIT license. |
| `skills/` | Product | Shipped declarative skill (`skills/holoself/SKILL.md`). |
| `schemas/` | Product | Shipped JSON schemas (17 files listed in [Product schemas](#product-schemas) below). |
| `docs/` | Product | Documentation tree: `docs/README.md`, `docs/repository-map.md`, `docs/architecture.md`, `docs/linked-ecosystem.md`, `docs/migration.md`, `docs/ownership.md`, `docs/usage.md`, `docs/web-gui.md`, and `docs/{assets,backlog,concepts,contributing,decisions,guides,reference,releases,reports,specifications,start,trust,workbench}/`. |
| `scripts/` | Product tooling | Repository verification and evaluation scripts: `scripts/verify.mjs`, `scripts/run-tests.mjs`, `scripts/package-audit.mjs`, `scripts/generate-reference.mjs`, `scripts/mcp-smoke.mjs`, and research/evaluation harnesses (`scripts/c00-baseline.mjs`, `scripts/eval-retrieval.mjs`, `scripts/evidence-spike.mjs`, `scripts/evidence-docling-spike.py`, `scripts/evidence-supervisor-linux.sh`, `scripts/evidence-supervisor-windows.ps1`). |
| `tests/` | Product tooling | Node `--test` test suite (`tests/*.test.mjs`), helpers (`tests/helpers/`), and synthetic fixtures (`tests/fixtures/`). Not shipped in the npm package. |
| `.github/` | Product tooling | GitHub Actions workflows (`.github/workflows/verify.yml`, `.github/workflows/release.yml`), issue templates, and pull-request template. |
| `CONTRIBUTING.md` | Product tooling | Contributor workflow, verification commands, and pull-request checklist. |
| `.gitignore` | Product tooling | Git ignore rules for local state, agent harnesses, and `.local/`. |
| `.gitattributes` | Product tooling | Git line-ending normalization rules. |
| `.pi/` | Product tooling | Tracked subagent evaluation artifacts under `.pi/subagents/artifacts/` (new local Pi state is git-ignored). |
| `AGENTS.md` | Product tooling | Repository agent instructions for contributors and coding agents. |
| `.local/` | Owner-local | Git-ignored owner-specific working notes (such as `.local/backlog/`). Never tracked in Git or packaged. |

## Product schemas

The 17 JSON schemas in `schemas/` belong to the Holoself product (documented in [docs/reference/schemas.md](reference/schemas.md) and exercised by `tests/`):

- `schemas/adapter-capability.schema.json` — startup adapter capability evidence
- `schemas/catalog.schema.json` — deterministic incremental catalog
- `schemas/coaching-v1.schema.json` — local coaching cycle contract (`tests/evidence-contract.test.mjs`)
- `schemas/context-decision-cache.schema.json` — content-free context decision cache (deprecated)
- `schemas/context.schema.json` — resolved runtime context packet
- `schemas/document-metadata.schema.json` — canonical Markdown frontmatter
- `schemas/evidence-v1.schema.json` — evidence ownership and revision contract (`tests/evidence-contract.test.mjs`)
- `schemas/lens-bindings.schema.json` — self-side project lens bindings (`tests/docs.test.mjs`)
- `schemas/lens.schema.json` — self-side lens definition (`tests/evidence-contract.test.mjs`)
- `schemas/link.schema.json` — project `.holoself/link.yaml` contract
- `schemas/links-registry.schema.json` — self-side linked spaces registry
- `schemas/maintenance-plan.schema.json` — digest-bound maintenance plan
- `schemas/migration-plan.schema.json` — legacy access-policy/lens migration plan
- `schemas/migration-receipt.schema.json` — migration execution receipt
- `schemas/policy-defaults.schema.json` — directory-level privacy policy defaults (`tests/policy-defaults.test.mjs`)
- `schemas/proposal.schema.json` — proposal review lifecycle (`tests/evidence-contract.test.mjs`)
- `schemas/selves.schema.json` — per-machine self map (`selves.json`)
