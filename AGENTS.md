# Holoself

Holoself connects local approved context to independent AI projects through task-specific lenses and review. It is an open-source, local-first whole-person context protocol built on Markdown, project links, lenses, provenance, deterministic local indexing, and explicit proposal review.

## Purpose

Ship the `holoself` CLI, MCP server, and web GUI (Node.js 22 or newer, package `holoself-ai`, binary `holoself`). Projects own their artifacts; the canonical self root owns approved reusable personal knowledge. Read [CONTRIBUTING.md](CONTRIBUTING.md) for the contribution flow and testing requirements.

## Domain

- **Self root**: private Markdown data root chosen by `HOLOSELF_HOME` or `--data-dir`. It is never part of this repository or the package.
- **Lens**: a self-side definition that narrows read scope and relevance. Project choices live in self-side bindings.
- **Link**: project-local metadata (`.holoself/link.yaml`) that grants read scope. It does not transfer ownership or grant write access.
- **Proposal**: a project-local pending discovery. Only explicit human approval changes canonical self context.
- **Packet and index**: generated, disposable, non-authoritative retrieval output.

Terminology: [docs/concepts/terminology.md](docs/concepts/terminology.md).

## Architecture

Canonical self Markdown flows through link, lens, lifecycle, task, and privacy filters into a bounded context result for a tool in an independent project; discoveries return as pending proposals. Source lives in `src/` (CLI, MCP server, link, policy, retrieval, proposals, render, web), the entry point is `bin/holoself.mjs`, and shipped skills are in `skills/`. Design: [docs/architecture.md](docs/architecture.md); repository layout: [docs/repository-map.md](docs/repository-map.md); decisions in `docs/decisions/<slug>.md`; specifications in `docs/specifications/<slug>.md`.

## Verify

- `npm run verify`: the full gate (tests, package audit, `--help`, `capabilities --json`). CI runs it as the `Verify` check on every pull request.
- `npm test`: tests only. `npm run smoke:mcp` and `npm run eval:retrieval` exercise MCP and retrieval.
- After changing CLI commands or options, regenerate the reference with `npm run docs:reference`.

## Workflow

- Public GitHub issues are the entry point for outside contributors; open one for scope agreement before large features and architectural changes.
- Branch from `main` with one of the prefixes `work/`, `feature/`, `fix/`, `hotfix/`, `spike/`, or `chore/`.
- One focused change per pull request, squash-merged with the PR title as the commit message. Complete the pull-request template and keep the branch current until `Verify` passes.

## Backlog

The maintainer's tracker is the private `smota/backlogs` board at `projects/holoself/backlog`; outside contributors use public issues. The repository's own `docs/backlog/YYYY-MM-DD-<slug>.md` files (Goal, Decisions, Cross-repo order; format in [docs/backlog/README.md](docs/backlog/README.md)) record design-level plans; owner working notes stay in the git-ignored `.local/backlog/`.

## Release

Releases follow [docs/contributing/releases.md](docs/contributing/releases.md): a `work/release-vX.Y.Z` pull request updates `package.json`, `src/version.mjs`, `CHANGELOG.md`, and `docs/releases/X.Y.Z.md`; a maintainer then pushes the annotated `vX.Y.Z` tag, which runs `.github/workflows/release.yml` (metadata check, `npm run verify`, GitHub Release). Ordinary pull requests do not change the version.

## Security

- Personal data never enters this repository, tests, fixtures, or the package; use synthetic data only. Never copy real self data into the repo.
- Generated data (exports, snapshots, packets, indexes, ledgers, project `.holoself/` content) is private by default; the served-context ledger is local-only and git-ignored.
- Reading context never authorizes publication or another external action. Telemetry is loopback-only and off without a valid local consumer configuration.
- Trust documents: [PRIVACY.md](PRIVACY.md), [docs/trust/threat-model.md](docs/trust/threat-model.md), [docs/trust/safety-guarantees.md](docs/trust/safety-guarantees.md).
