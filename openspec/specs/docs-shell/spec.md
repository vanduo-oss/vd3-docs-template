# docs-shell Specification

## Purpose
Reusable documentation shell chrome, dock, sidebar, theme store, and SSR/hydration bootstrap.

## Requirements

### Requirement: docs-app-shell-structure

`src/shell/DocsAppShell.vue`, `src/shell/layout/VdSiteDock.vue`, `src/shell/layout/VdSidebar.vue`, and `src/shell/layout/DocsLayout.vue` MUST render the documentation chrome driven strictly by `src/docs.config.ts`, `src/brand.ts`, and `src/nav.ts`, with skip link, live navigation status region, global search modal, and toast container.

#### Scenario: docs layout renders sidebar and content

- **GIVEN** a route with `meta.layout === "docs"`
- **WHEN** `DocsAppShell` renders
- **THEN** `VdSidebar` renders matching sidebar modes and active route indicators alongside `.doc-content`

### Requirement: docs-shell-theme-store

`src/shell/stores/theme.ts` and `src/shell/bootstrap.ts` MUST coordinate theme preference, primary/neutral/palette/font defaults, and isolated demo previews without polluting saved dock preferences.

#### Scenario: shell bootstrap initializes theme cleanly

- **GIVEN** an application entry calling `bootstrapDocsApp`
- **WHEN** mounted in a browser or SSR environment
- **THEN** SSR completes without touching `window` or `localStorage`, and client hydration applies configured defaults
