---
name: vd3-docs-template
description: Use when authoring documentation pages, configuring navigation, or maintaining the shared docs shell in a vd3-docs-template site.
---

# vd3-docs-template Authoring Guide

This repository is the Vue 3 + `vite-ssg` documentation template powered by `@vanduo-oss/vd3` and upstream owner of the reusable `src/shell/**` and `scripts/shell/**` layers.

## Adding or Updating Documentation Pages

1. **Create the page SFC** under `src/pages/<group>/<Name>.vue`. Use `<VdIcon name="..." />` for icons and `<DocCodeSnippet>` for code samples.
2. **Register navigation** in `src/nav.ts`:
   - Sidebar pages belong in `nav.tabs[].categories[].sections[]`.
   - Top-level pages belong in `nav.pages[]`.
   - Hidden sub-pages owned by a top-level page belong in `nav.pages[].children[]` (excluded from `VdSidebar`, included in search, sitemap, Markdown output, parent dock highlight, and back link).
3. **Register the lazy route** in `src/router.ts` (`sectionPages` map).

## `DocCodeSnippet` Prop Contract

`src/shell/components/DocCodeSnippet.vue` wraps `VdCodeSnippet` with `@vanduo-oss/vd3/highlight` and accepts ONLY:

- `html`, `css`, `js`, `shell`, `vue` (string tabs)
- `defaultOpen` (boolean, defaults to `true`)
- `toggleLabel` (default `"Show Code"`)
- `expandedLabel` (default `"Hide Code"`)

Never pass `:code`, `language`, `label`, or `:ts` (causes blank code boxes).

## Shell Sync Boundary

- `src/shell/**` and `scripts/shell/**` are upstream reusable shell layers synced into downstream docs repositories.
- Keep shell files 100% generic — never introduce downstream-specific package names, domains, brand marks, or bundle identifiers into `src/shell/**`, `scripts/shell/**`, or `openspec/specs/**`.
- Downstream repositories MUST NOT edit `src/shell/**` or `scripts/shell/**` directly; edit here and run `pnpm run sync:shell` downstream.
- `package.json` `"version"` is this template's version. Record each shell release in `CHANGELOG.md` and `src/pages/changelog.vue`. `sync:shell` stores that version as `sourceVersion` in the downstream `src/shell/.shell-sync.json`.

## Agent-Readable Outputs

`pnpm run build` generates directly from prerendered HTML:

- `dist/<route>.md` (`dist/index.md` for `/`) with YAML frontmatter and fenced snippet blocks
- `dist/llms.txt` (grouped index linking every `.md` route)
- `dist/llms-full.txt` (concatenated corpus)
- `dist/sitemap.xml` and `dist/search/search-index.json`

`pnpm dev` serves those same `.md`, `/llms.txt`, and `/llms-full.txt` routes from memory (SSR plus `domToMarkdown`) so **Open .md** matches production without a build. The first `/llms.txt` request renders the nav set once and caches it until a source file changes.

`public/_headers` serves `*.md` with `Content-Type: text/markdown; charset=utf-8` and `llms*.txt` as `text/plain; charset=utf-8`.

## Verification Gates

Run before committing:

```sh
pnpm test
pnpm run build
pnpm run search:refresh
pnpm run test:content
pnpm run test:markdown
pnpm run typecheck
pnpm run lint
pnpm run format:check
pnpm run stylelint
pnpm run test:specs
```
