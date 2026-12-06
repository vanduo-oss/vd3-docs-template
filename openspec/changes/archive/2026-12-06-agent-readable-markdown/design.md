# Design: Agent-Readable Markdown Routes & llms.txt

- `domToMarkdown(root, meta)` clones the element, strips interactive/toolbar chrome (`.doc-page-actions`, `.doc-child-header`, `svg`, `nav`, `aside`, `script`, `style`), extracts every `pre[data-lang]` inside `.vd-code-snippet` as fenced Markdown code blocks (`vue`, `html`, `css`, `js`, `shell`, `json`), converts HTML tables to GFM tables, and prepends YAML frontmatter (`title`, `url`, `section`, `updated`).
- In `pnpm dev`, `DocPageActions` hides the static "Open .md" link and "Copy as Markdown" converts the live `.doc-content ?? main` DOM via `domToMarkdown`.
