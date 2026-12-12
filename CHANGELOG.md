# Changelog

`vd3-docs-template` is the upstream source for the shared documentation shell.
`package.json` `"version"` is the template version. Downstream sites record it
as `sourceVersion` in `src/shell/.shell-sync.json` when they run `pnpm run sync:shell`.

## 2.0.1 — 2026-12-12

### Changed

- `pnpm dev` serves the same `.md`, `/llms.txt`, and `/llms-full.txt` routes as a production build, and **Open .md** is available while developing.
- **Copy as Markdown** and **Open .md** sit on the same row as each page title. On a narrow column they drop under the title.
- `.demo-control-row` is the shared demo spacing: a 13px gap, with ring buttons keeping their offset margin so the outer stroke does not touch the next control.

## 2.0.0 — 2026-12-06

### Changed

- Aligned the starter with `@vanduo-oss/vd3` 2.0.0.

## 1.1.0 — 2026-12-04

### Changed

- Unified the Fibonacci elevation ladder across Light and Dark modes, fixed obsidian site-dock contrast, and polished Level 0 guide link cards.

## 1.0.0 — 2026-12-03

### Added

- Initial standalone documentation template: `src/shell/` and `scripts/shell/` driven by `src/docs.config.ts`, prerendered routes, search, and the theme customizer.
