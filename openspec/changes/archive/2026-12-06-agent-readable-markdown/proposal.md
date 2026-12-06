# Proposal: Agent-Readable Markdown Routes & llms.txt

## Why

Human readers browse prerendered HTML documentation, while coding agents work much more reliably with clean Markdown (`*.md`) and a site index (`/llms.txt` + `/llms-full.txt`). Generating Markdown directly from the same prerendered HTML that humans read ensures content can never drift.

## What Changes

- Add shared DOM-to-Markdown converter `src/shell/lib/html-to-markdown.ts`.
- Add post-build script `scripts/shell/generate-markdown.mjs` emitting `dist/<route>.md` (`dist/index.md` for `/`), `dist/llms.txt`, and `dist/llms-full.txt`, plus `--check` mode (`pnpm run test:markdown`).
- Add `src/shell/components/DocPageActions.vue` ("Copy as Markdown" + "Open .md") mounted in `DocsLayout.vue` and child layout, plus `<link rel="alternate" type="text/markdown">` in `DocsAppShell.vue`.
- Add `public/_headers` serving `.md` as `text/markdown; charset=utf-8` and `llms*.txt` as `text/plain; charset=utf-8`.

## Non-goals

- Runtime Accept-header content negotiation via Cloudflare Pages Functions (deferred).
- Maintaining duplicate hand-authored Markdown copies beside `.vue` pages.
