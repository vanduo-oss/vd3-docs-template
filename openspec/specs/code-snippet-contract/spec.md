# code-snippet-contract Specification

## Purpose
Prop contract and default expanded Show/Hide Code presentation for `DocCodeSnippet.vue`.

## Requirements

### Requirement: doc-code-snippet-prop-contract

`src/shell/components/DocCodeSnippet.vue` SHALL wrap `VdCodeSnippet` with `highlightCode` from `@vanduo-oss/vd3/highlight` and accept ONLY `html`, `css`, `js`, `shell`, `vue`, `defaultOpen` (default `true`), `toggleLabel` (default `"Show Code"`), and `expandedLabel` (default `"Hide Code"`).

#### Scenario: snippets start expanded with Show/Hide Code labels

- **GIVEN** `DocCodeSnippet` mounted with a `vue` or `html` prop
- **WHEN** rendered initially and toggled
- **THEN** `data-expanded` starts `"true"` showing `"Hide Code"`, and collapses to `"Show Code"` on click
