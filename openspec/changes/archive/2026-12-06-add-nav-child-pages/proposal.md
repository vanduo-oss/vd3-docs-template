# Proposal: Nav Child Pages

## Why

Top-level pages in `src/nav.ts` (such as a bundle index page) sometimes own dedicated sub-pages that should NOT appear in the Components sidebar, yet still belong to search, `sitemap.xml`, Markdown exports, and dock active-state highlighting, and render a back link to their parent page.

## What Changes

- Add optional `children?: NavSection[]` to `NavPage` in `src/shell/types.ts`.
- Add `src/shell/composables/useNavParent.ts` (`findNavParent` and `useNavParent`).
- Highlight a parent `NavPage` in `VdSiteDock.vue` whenever the active route matches one of its `children`.
- Support `route.meta.layout === "child"` in `DocsAppShell.vue` with a `← <Parent Title>` back link and full-width content frame.
- Update `flattenNav()` in `src/nav.ts` and `scripts/shell/generate-search.mjs` to include `pages[].children`.

## Non-goals

- Adding child routes into `VdSidebar.vue`.
