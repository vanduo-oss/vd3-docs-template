> ⚠️ **Maintenance ending 2027-01-31.** vanduo-oss cannot continue maintaining this project due to lack of time resources. Critical/security fixes only until the final release (2027-01-15 freeze); the repository will be archived on **2027-01-31**. There is no replacement or migration path. See the [pinned announcement issue](https://github.com/vanduo-oss/vd3/issues/44) for details and takeover options.

<p align="center">
  <img src="https://raw.githubusercontent.com/vanduo-oss/vd3/main/assets/vd3-ui-lockup-dark.svg" alt="VD3 UI" width="360">
</p>

# vd3-docs-template

<a href="https://snyk.io/?utm_source=open-source&utm_medium=pg-ptr&utm_campaign=ref-2501-osp&utm_content=pg-cta"><img src="https://raw.githubusercontent.com/vanduo-oss/vd3-docs-template/main/assets/scanned-by-snyk.png" alt="Scanned by Snyk" width="206" height="141"></a>

[![license: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](./LICENSE)

Standalone Vue 3 + `vite-ssg` documentation starter template powered by [`@vanduo-oss/vd3`](https://www.npmjs.com/package/@vanduo-oss/vd3). Agents use [SKILL.md](./SKILL.md).

Heads up: this template is built on `@vanduo-oss/vd3`, which is no longer maintained (archived 2027-01-31). The template itself remains a working vite-ssg starter; fork freely and swap the UI layer if you need an actively maintained library.

## Security

This repo is monitored with [Snyk](https://snyk.io/?utm_source=open-source&utm_medium=pg-ptr&utm_campaign=ref-2501-osp&utm_content=pg-cta).

`.npmrc` enforces the vd3 hardened install policy (`ignore-scripts`, `minimum-release-age`, `save-exact`, `strict-peer-dependencies`, `trust-policy=no-downgrade`, `block-exotic-subdeps`, and an explicit `registry`). The `@vanduo-oss/*` scope is excluded from the release-age gate so new publishes install immediately.

## Quick Start

Requires Node 26 LTS (`.nvmrc`) and pnpm 10.28.2 via `corepack enable`. Clone directly, scaffold via `giget`, or click **Use this template** on GitHub:

```sh
git clone https://github.com/vanduo-oss/vd3-docs-template.git my-docs
# or: npx giget@latest gh:vanduo-oss/vd3-docs-template my-docs
cd my-docs
corepack enable
pnpm install
pnpm run dev             # http://localhost:5173
```

## Customization Map

- `src/docs.config.ts` — Site title, SEO, `baseUrl`, dock links, sidebar modes, and theme defaults (pure TS, no `.vue` imports).
- `src/brand.ts` — `BrandMark` Vue component and optional `faviconOptions` for `VdThemeCustomizer`.
- `src/nav.ts` — Sidebar groups, search metadata, and top-level pages.
- `src/router.ts` & `src/pages/` — Lazy-loaded `.vue` routes (optional Markdown via `unplugin-vue-markdown`; see [SKILL.md](./SKILL.md)).
- `src/shell/` & `scripts/shell/` — Upstream reusable docs shell (dock, sidebar, search modal, theme store, external palettes, 5 icon packs, `DocCodeSnippet`, localhost Agentation, and SSG scripts).

## Commands

```sh
pnpm run dev             # Local dev server (http://localhost:5173)
pnpm run build           # Prerender SSG routes + sitemap.xml + search-index.json
pnpm run search:refresh  # Update committed public/search/search-index.json
pnpm run preview         # Preview dist/ on http://localhost:8787
pnpm test                # Vitest unit suite
pnpm run test:specs      # Validate OpenSpec + shell purity guard
pnpm run test:a11y       # Playwright + axe accessibility smoke
pnpm run test:e2e        # Playwright desktop suite
```

## Static Deployment

`pnpm run build` outputs a static site to `dist/` ready for:

- **Cloudflare Pages:** `wrangler pages deploy dist`
- **GitHub Pages:** upload `dist/` via `actions/upload-pages-artifact`
- **Netlify / Vercel:** publish directory `dist` with build command `pnpm run build`

## License

[MIT](./LICENSE) © Vanduo
