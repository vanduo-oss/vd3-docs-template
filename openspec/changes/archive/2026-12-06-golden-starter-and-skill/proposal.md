# Proposal: Golden Starter Home & Template Agent Skill

## Why

Consumers cloning `vd3-docs-template` should immediately see an idiomatic v2.0.0 homepage built on `<VdGoldenSection>` and `<VdGoldenBento>`, and coding agents working in a template clone need a concise `SKILL.md` explaining page registration, `DocCodeSnippet` props, shell-sync boundaries, and verification commands.

## What Changes

- Rebuild `src/pages/home.vue` with a hero zone + 3 `<VdGoldenSection>` / `<VdGoldenBento>` starter sections using `<VdIcon>`.
- Add root `SKILL.md` documenting page creation, `DocCodeSnippet` prop contract, shell sync rules, `.md` / `llms.txt` outputs, and verification commands.

## Non-goals

- Shipping downstream product stories inside the generic starter template.
