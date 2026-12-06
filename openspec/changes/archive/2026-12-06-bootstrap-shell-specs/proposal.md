# Proposal: Bootstrap Docs Shell OpenSpec

## Why

`vd3-docs-template` is the upstream source of truth for the shared documentation shell (`src/shell/**`, `scripts/shell/**`) consumed by downstream sites such as `vd3-docs`, yet its specs previously lived inside `vd3-docs/openspec/` from before the shell extraction. Bootstrapping OpenSpec here gives the reusable shell, SSG build/search/sitemap scripts, self-hosted palettes/icon packs, `DocCodeSnippet` wrapper, and localhost Agentation toolbar a proper specification home.

## What Changes

- Initialize `openspec/` in `vd3-docs-template` with `config.yaml` and six core spec domains:
  - `docs-shell`
  - `docs-build`
  - `shell-sync-contract`
  - `palettes-and-icon-packs`
  - `code-snippet-contract`
  - `agentation-toolbar`
- Add `scripts/check-specs.mjs` (`pnpm run test:specs`) to validate specs strictly and enforce shell purity against downstream identifiers.
- Update `README.md` and `.github/workflows/ci.yml` to document and run `test:specs`.

## Non-goals

- Importing site-specific content specs from downstream `vd3-docs` (site copy stays downstream).
- Adding nav child pages or `.md` / `llms.txt` generation in this bootstrap change (those land in dedicated follow-up changes).
