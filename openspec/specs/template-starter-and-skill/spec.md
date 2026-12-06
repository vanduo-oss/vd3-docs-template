# template-starter-and-skill Specification

## Purpose
Starter golden-section homepage and `SKILL.md` guide for agents authoring documentation sites from `vd3-docs-template`.

## Requirements

### Requirement: golden-starter-home

`src/pages/home.vue` SHALL render a starter homepage built on `<VdGoldenSection>` (row and reversed row) and `<VdGoldenBento>` (with `tile` children) using `<VdIcon>` rather than raw third-party icon classes.

#### Scenario: starter home renders golden sections and bento

- **GIVEN** `src/pages/home.vue` mounted or prerendered
- **WHEN** its markup is inspected
- **THEN** `.vd-golden-section-row`, `.vd-golden-bento`, and `.vd-golden-section-tile` render cleanly

### Requirement: template-agent-skill

The template root MUST ship `SKILL.md` in Agent-Skills format documenting how to add routes (`src/nav.ts`, `src/router.ts`), `DocCodeSnippet` props, the shell-sync boundary, `.md` / `llms.txt` generation, and required checks.

#### Scenario: template skill exists with valid frontmatter

- **GIVEN** `SKILL.md` in the template root
- **WHEN** parsed
- **THEN** it starts with YAML `name` and single-line `description: Use when ...` and documents the verification workflow
