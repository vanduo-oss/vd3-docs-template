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

`DocsAppShell.vue` MUST emit `<link rel="alternate" type="text/markdown">` pointing to the route's `.md` path; `DocPageActions.vue` MUST provide "Copy as Markdown" (fetch the route `.md` first, then fall back to live DOM conversion) and "Open .md" in both dev and production; and `public/_headers` MUST serve `*.md` with `Content-Type: text/markdown; charset=utf-8`.

#### Scenario: header link and page actions render

- **GIVEN** a docs route rendered in `DocsAppShell`
- **WHEN** the head and page actions bar are inspected
- **THEN** `<link rel="alternate" type="text/markdown">` points to `<route>.md`, "Copy as Markdown" renders, and "Open .md" links to that route's `.md` path

### Requirement: dev-server-markdown-routes

`pnpm dev` MUST serve each canonical `src/nav.ts` route at `/<route>.md` (`/index.md` for `/`), plus `/llms.txt` and `/llms-full.txt`, using `domToMarkdown` on `.doc-content ?? main` and the same index builder as `generate-markdown.mjs`.

#### Scenario: dev server returns a page markdown file and the llms index

- **GIVEN** `pnpm dev` is running
- **WHEN** a client requests the `.md` path for a canonical nav route, and `/llms.txt`
- **THEN** each response is 200 with a non-empty body

### Requirement: dev-server-markdown-content-types

Dev `*.md` responses MUST use `Content-Type: text/markdown; charset=utf-8`. Dev `/llms.txt` and `/llms-full.txt` responses MUST use `Content-Type: text/plain; charset=utf-8`.

#### Scenario: content types match the production headers

- **GIVEN** `pnpm dev` is running
- **WHEN** a client requests a canonical `.md` route and `/llms.txt`
- **THEN** the content types are `text/markdown; charset=utf-8` and `text/plain; charset=utf-8`

### Requirement: dev-server-rejects-unknown-markdown

`pnpm dev` MUST NOT serve a `/*.md` path that is not a canonical nav route.

#### Scenario: unknown markdown path is not served

- **GIVEN** `pnpm dev` is running
- **WHEN** a client requests `/does-not-exist.md`
- **THEN** the dev markdown handler does not return that path as markdown
