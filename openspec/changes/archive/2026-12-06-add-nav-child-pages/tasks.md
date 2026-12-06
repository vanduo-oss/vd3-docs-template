# Tasks: Nav Child Pages

- [x] Add `children?: NavSection[]` to `NavPage` in `src/shell/types.ts`
- [x] Create `src/shell/composables/useNavParent.ts` and update `VdSiteDock.vue` + `DocsAppShell.vue` (`layout === "child"`)
- [x] Update `flattenNav` in `src/nav.ts` and `scripts/shell/generate-search.mjs`
- [x] Add unit tests and run `pnpm test`, `pnpm run build`, `pnpm run typecheck`, `pnpm run lint`, `pnpm run stylelint`, `pnpm run test:specs`
