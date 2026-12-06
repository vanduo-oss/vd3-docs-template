# vd3-docs-template

Standalone Vue 3 + `vite-ssg` documentation starter template powered by [`@vanduo-oss/vd3`](https://www.npmjs.com/package/@vanduo-oss/vd3).

## Quick Start

You don't need a custom npm installer CLI—use any of the following:

```sh
# 1. Clone directly
git clone https://github.com/vanduo-oss/vd3-docs-template.git my-docs
cd my-docs

# 2. Or scaffold without git history via giget
npx giget@latest gh:vanduo-oss/vd3-docs-template my-docs
cd my-docs
```

Or click **Use this template** on GitHub.

Then install and start the dev server (requires Node.js 26+ and pnpm 10+):

```sh
corepack enable
pnpm install
pnpm run dev
```

## Customization Map

- `src/docs.config.ts` — Site title, SEO descriptions, `baseUrl` (for canonical links & `sitemap.xml`), dock links, sidebar modes, and theme defaults. Keep this file pure TypeScript (no `.vue` imports) so Node build scripts can read it directly.
- `src/brand.ts` — Exports your `BrandMark` Vue component and optional `faviconOptions` for `VdThemeCustomizer`.
- `src/nav.ts` — Sidebar groups, search metadata, and top-level pages.
- `src/router.ts` & `src/pages/` — Lazy-loaded `.vue` documentation pages.
- `src/shell/` & `scripts/shell/` — Reusable docs shell (dock, sidebar, search modal, theme store, self-hosted external palettes & 5 icon packs, `DocCodeSnippet` wrapper, localhost Agentation toolbar, and SSG sitemap/search scripts). Upstream source of truth for downstream docs consumers.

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

## Optional: Authoring Pages in Markdown

Pages default to pure `.vue` SFCs with zero extra dependencies. If you prefer `.md` files alongside `.vue` pages, install `unplugin-vue-markdown`, register `Markdown()` in `vite.config.ts`, and import `.md` routes in `src/router.ts`.

## License

[MIT](./LICENSE).
