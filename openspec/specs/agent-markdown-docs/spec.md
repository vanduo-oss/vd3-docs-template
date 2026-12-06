# agent-markdown-docs Specification

## Purpose
Post-build Markdown conversion (`*.md`, `/llms.txt`, `/llms-full.txt`), discovery links, page actions, and Cloudflare response headers.

## Requirements

### Requirement: agent-markdown-build-outputs

`scripts/shell/generate-markdown.mjs` MUST run in `pnpm run build` after `vite-ssg build`, converting `.doc-content ?? main` from every canonical HTML file in `dist/` (per `src/nav.ts`) into `dist/<route>.md` (`dist/index.md` for `/`), plus `dist/llms.txt` and `dist/llms-full.txt`, and MUST verify completeness under `--check` (`pnpm run test:markdown`).

#### Scenario: every canonical route emits Markdown and appears in llms.txt

- **GIVEN** a completed `pnpm run build`
- **WHEN** `pnpm run test:markdown` runs
- **THEN** every route in `src/nav.ts` has a non-empty `.md` file with YAML frontmatter and is listed in `dist/llms.txt` and `dist/llms-full.txt`

### Requirement: html-to-markdown-fidelity

`src/shell/lib/html-to-markdown.ts` MUST preserve headings, paragraphs, links, lists, GFM tables, and every `pre[data-lang]` snippet pane inside `.vd-code-snippet` as fenced code blocks while stripping UI chrome (`button`, `svg`, `nav`, `.doc-page-actions`).

#### Scenario: multi-tab code snippets and tables convert cleanly

- **GIVEN** `.doc-content` HTML containing a GFM-convertible `<table>` and a `.vd-code-snippet` with `html` and `vue` panes
- **WHEN** `domToMarkdown` runs
- **THEN** the output contains a GFM table and both `html` and `vue` fenced blocks with syntax spans stripped

### Requirement: page-markdown-discovery-and-headers

`DocsAppShell.vue` MUST emit `<link rel="alternate" type="text/markdown">` pointing to the route's `.md` path; `DocPageActions.vue` MUST provide "Copy as Markdown" (with live DOM fallback in dev mode) and "Open .md" (when not in dev mode); and `public/_headers` MUST serve `*.md` with `Content-Type: text/markdown; charset=utf-8`.

#### Scenario: header link and page actions render

- **GIVEN** a docs route rendered in `DocsAppShell`
- **WHEN** the head and page actions bar are inspected
- **THEN** `<link rel="alternate" type="text/markdown">` points to `<route>.md` and "Copy as Markdown" renders
