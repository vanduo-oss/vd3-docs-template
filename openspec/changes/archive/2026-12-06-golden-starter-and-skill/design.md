# Design: Golden Starter Home & Template Agent Skill

- `src/pages/home.vue` uses `<VdGoldenSection variant="row">`, `<VdGoldenSection variant="row" reversed>`, and `<VdGoldenBento>` with 3 `<VdGoldenSection variant="tile">` items, keeping zero raw third-party icon-font classes.
- `SKILL.md` follows Agent-Skills YAML frontmatter (`name` + single-line `description: Use when ...`).
