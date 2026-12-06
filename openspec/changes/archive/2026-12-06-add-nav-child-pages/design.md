# Design: Nav Child Pages

- `NavPage.children` uses the existing `NavSection` interface so child pages share route, title, icon, and keywords metadata without inventing a new type.
- `findNavParent(routePath, nav)` lives in `src/shell/composables/useNavParent.ts`, keeping `VdSiteDock.vue` and `DocsAppShell.vue` 100% generic with zero consumer-specific route knowledge.
- Search and sitemap continue reading from `nav.ts` and prerendered `dist/**/*.html` files respectively, so child pages remain discoverable to humans and agents.
