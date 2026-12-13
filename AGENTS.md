# Holoself

## Purpose

Holoself lets people reuse approved personal context across AI tools while
keeping control of what each project can read and what becomes reusable.
It is an open-source, local-first protocol built on Markdown, project links,
lenses, provenance, deterministic local indexing, and explicit proposal review.

## Domain

- **Self root** is the person's private Markdown root, selected through
  `HOLOSELF_HOME` or `--data-dir`. It holds canonical reusable context.
- **Lens** is a self-side definition of read scope and relevance. Self-side
  bindings select lenses for projects.
- **Link** is project-local metadata in `.holoself/link.yaml` that grants read
  scope. It carries no authority to write to the self root.
- **Proposal** is a project-local pending discovery. Canonical context changes
  only after explicit human approval.
- **Packets and indexes** are generated, disposable retrieval outputs.
  Canonical Markdown remains the source of truth.

See [terminology](docs/concepts/terminology.md) for the full domain vocabulary.

## Architecture

- The `holoself-ai` package ships the `holoself` CLI, MCP server, and web GUI.
  The CLI starts at `bin/holoself.mjs`, implementation lives in `src/`, and
  shipped skills live in `skills/`.
- Canonical Markdown passes through link, lens, lifecycle, task, and privacy
  filters to produce bounded context. Discoveries return as pending proposals.
- When changing a surface, start with the [repository map](docs/repository-map.md)
  and the [architecture](docs/architecture.md). Consult `docs/decisions/` and
  `docs/specifications/` before changing a documented contract.

## Judgment

- Preserve local-first operation, provenance, and explicit review. For a
  retrieval shortcut, keep any cache rebuildable from Markdown and apply the
  same scope and privacy checks before serving cached content.
- Fail closed when privacy, provenance, or filesystem authority is unclear.
  If a request needs broader scope, ask the context owner to review a
  self-side grant. An ambiguous request cannot expand read or write authority.
- Verify changed behavior with synthetic data. Exercise the normal entry point
  and the relevant refusal path when a change touches a trust boundary.

## Boundaries

- Holoself owns the context protocol and its tools. Maintainers agree on scope
  for large features and architectural changes through a public issue.
- Independent projects own their workflows and artifacts. Route artifact
  cleanup and publication requests to the owning project for authorization.
- The person who owns the self root controls its contents and grants.
  Route a discovery to that owner as a pending proposal. A valid project link
  cannot approve a proposal or authorize a canonical write.

## Security

- Keep personal context, credentials, and private paths outside this repository,
  package, fixtures, and public reports. Use synthetic data for examples and tests.
- Keep generated exports, snapshots, packets, indexes, ledgers, and project
  `.holoself/` content private. The served-context ledger is local-only and
  git-ignored.
- Read access carries no permission for publication or other external actions.
  Telemetry is loopback-only and off without a valid local consumer configuration.
- For changes to trust boundaries, read the [privacy policy](PRIVACY.md),
  [threat model](docs/trust/threat-model.md), and
  [safety guarantees](docs/trust/safety-guarantees.md).

## Backlog

Use the maintainer's [public issue tracker](https://github.com/smota/holoself/issues)
for current public work and new requests. Search before opening an issue.
Branch from `main` with one of these prefixes: `work/`, `feature/`, `fix/`,
`hotfix/`, `spike/`, or `chore/`.
See the [backlog guide](docs/backlog/README.md) for design-level plans and
[CONTRIBUTING.md](CONTRIBUTING.md) for branches and pull requests.

## Verify

- From the repository root with Node.js 22 or newer, run `npm run verify`.
  It runs the tests, package audit, `--help`, and `capabilities --json`.
  Keep the pull request current until GitHub's `Verify` check passes.
- Report any failed or skipped check. After changing CLI commands or options,
  regenerate the reference with `npm run docs:reference`.

## Release

Maintainers squash-merge accepted pull requests into `main`. Version changes
belong in release pull requests. A maintainer tags the merged release commit
with an annotated `vX.Y.Z` tag. The [release guide](docs/contributing/releases.md)
covers metadata and publication checks. Confirm the Release workflow succeeded
and the published GitHub Release uses the intended tag and commit.

## World test

1. **Question** A GUI developer wants to serve cached context before policy
   checks to reduce latency. What would make caching acceptable?

   **Expected answer** Keep the cache rebuildable from canonical Markdown and
   apply the same scope and privacy checks before serving it (Judgment).

2. **Question** A linked project asks Holoself to apply a discovery to the self
   root and move the originating project artifact. Who decides each action?

   **Expected answer** Send a pending proposal to the self-root owner for
   explicit approval. Refer the move to the owning project for authorization.
   The link provides read scope only (Domain and Boundaries).

3. **Question** A contributor wants to attach a real served-context ledger to a
   public issue. What should they do to show the problem?

   **Expected answer** Keep the ledger local and private. Use a synthetic
   example for the public report (Security).
