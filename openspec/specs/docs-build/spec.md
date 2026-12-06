# docs-build Specification

## Purpose
Static SSG build, sitemap generation, canonical search index generation, and quality gates for the docs template.

## Requirements

### Requirement: ssg-build-and-outputs

`pnpm run build` MUST run `vite-ssg build`, `scripts/shell/generate-sitemap.mjs`, and `scripts/shell/generate-search.mjs` to prerender every route in `src/nav.ts` (including `NavPage.children`), emit `dist/sitemap.xml`, and emit `dist/search/search-index.json` directly from the prerendered HTML.

#### Scenario: search index stays synced with prerendered routes

- **GIVEN** a completed `pnpm run build`
- **WHEN** `pnpm run test:content` (`generate-search.mjs --check`) runs
- **THEN** every route registered in `src/nav.ts` (including `pages[].children`) has exactly one canonical search document matching `public/search/search-index.json`

### Requirement: template-quality-gates

The template MUST pass `typecheck`, `lint`, `stylelint`, `format:check`, `test`, `test:content`, and `test:specs`.

#### Scenario: all quality gates pass

- **GIVEN** a clean build
- **WHEN** the verification commands execute
- **THEN** each exits with status 0
