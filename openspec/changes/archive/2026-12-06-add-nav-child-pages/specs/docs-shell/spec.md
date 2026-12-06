## MODIFIED Requirements

### Requirement: docs-app-shell-structure

`src/shell/DocsAppShell.vue`, `src/shell/layout/VdSiteDock.vue`, `src/shell/layout/VdSidebar.vue`, and `src/shell/layout/DocsLayout.vue` MUST render the documentation chrome driven strictly by `src/docs.config.ts`, `src/brand.ts`, and `src/nav.ts`, with skip link, live navigation status region, global search modal, and toast container. When `route.meta.layout === "child"`, `DocsAppShell.vue` MUST render a full-width content container without `VdSidebar` and display a back link to the parent `NavPage` resolved via `useNavParent()`. `VdSiteDock.vue` MUST mark a dock link active when the active route is one of that page's `NavPage.children`.

#### Scenario: docs layout renders sidebar and content

- **GIVEN** a route with `meta.layout === "docs"`
- **WHEN** `DocsAppShell` renders
- **THEN** `VdSidebar` renders matching sidebar modes and active route indicators alongside `.doc-content`

#### Scenario: child layout omits sidebar and highlights parent dock link

- **GIVEN** a `NavPage` with `children` and an active route matching a child route with `meta.layout === "child"`
- **WHEN** `DocsAppShell` and `VdSiteDock` render
- **THEN** `VdSidebar` is omitted, a back link points to the parent `NavPage.route`, and the parent dock item has `.is-active`

## ADDED Requirements

### Requirement: nav-page-children-contract

`NavPage` in `src/shell/types.ts` SHALL support an optional `children?: NavSection[]` field. Child pages SHALL NOT be rendered inside `VdSidebar.vue`.

#### Scenario: child pages stay out of sidebar

- **GIVEN** a `NavTree` whose `pages` contain `children`
- **WHEN** `VdSidebar` renders tabs and categories
- **THEN** `NavPage.children` entries do not appear in the sidebar menu
