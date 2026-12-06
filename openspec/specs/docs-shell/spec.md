# docs-shell Specification

## Purpose
Reusable documentation shell chrome, dock, sidebar, theme store, and SSR/hydration bootstrap.

## Requirements

### Requirement: docs-app-shell-structure

`DocsAppShell.vue`, `VdSiteDock.vue`, `VdSidebar.vue`, and `DocsLayout.vue` MUST render the docs chrome from `docs.config.ts`, `brand.ts`, and `nav.ts`. For `route.meta.layout === "child"`, `DocsAppShell.vue` MUST render a full-width frame without `VdSidebar` and show a back link to the parent `NavPage` via `useNavParent()`. `VdSiteDock.vue` MUST mark a dock link active when matching one of its `NavPage.children`.

#### Scenario: docs layout renders sidebar and content

- **GIVEN** a route with `meta.layout === "docs"`
- **WHEN** `DocsAppShell` renders
- **THEN** `VdSidebar` renders matching sidebar modes and active route indicators alongside `.doc-content`

#### Scenario: child layout omits sidebar and highlights parent dock link

- **GIVEN** a `NavPage` with `children` and an active route matching a child route with `meta.layout === "child"`
- **WHEN** `DocsAppShell` and `VdSiteDock` render
- **THEN** `VdSidebar` is omitted, a back link points to the parent `NavPage.route`, and the parent dock item has `.is-active`

### Requirement: docs-shell-theme-store

`src/shell/stores/theme.ts` and `src/shell/bootstrap.ts` MUST coordinate theme preference, primary/neutral/palette/font defaults, and isolated demo previews without polluting saved dock preferences.

#### Scenario: shell bootstrap initializes theme cleanly

- **GIVEN** an application entry calling `bootstrapDocsApp`
- **WHEN** mounted in a browser or SSR environment
- **THEN** SSR completes without touching `window` or `localStorage`, and client hydration applies configured defaults

### Requirement: nav-page-children-contract

`NavPage` in `src/shell/types.ts` SHALL support an optional `children?: NavSection[]` field. Child pages SHALL NOT be rendered inside `VdSidebar.vue`.

#### Scenario: child pages stay out of sidebar

- **GIVEN** a `NavTree` whose `pages` contain `children`
- **WHEN** `VdSidebar` renders tabs and categories
- **THEN** `NavPage.children` entries do not appear in the sidebar menu
