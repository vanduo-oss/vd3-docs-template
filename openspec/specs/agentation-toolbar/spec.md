# agentation-toolbar Specification

## Purpose
Localhost-only embedded Agentation annotation toolbar integration and Vite dev/preview `/agentation` proxy.

## Requirements

### Requirement: localhost-agentation-toolbar

`src/shell/components/AgentationToolbar.vue` SHALL dynamically import and mount `<Agentation endpoint="/agentation" />` ONLY on approved localhost dev/preview ports (`5173`, `8787`, `8788`), with `vite.config.ts` proxying `/agentation` to `http://localhost:4747` on `server.proxy` and `preview.proxy`.

#### Scenario: toolbar stays inert in tests and production origins

- **GIVEN** a non-localhost origin or jsdom test environment
- **WHEN** `AgentationToolbar` mounts
- **THEN** it renders only a hidden placeholder without importing React or opening network connections
