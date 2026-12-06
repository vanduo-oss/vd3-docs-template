# Design: Bootstrap Docs Shell OpenSpec

- `src/shell/**` and `scripts/shell/**` are configured strictly through `@/docs.config`, `@/brand`, and `@/nav` so downstream consumers can sync shell files without merge conflicts or product leakage.
- Self-hosted palettes (`open-color`, `radix`, `catppuccin`) and 5 icon packs (`phosphor`, `lucide`, `material-symbols`, `heroicons`, `tabler`) reside in `src/shell/styles/palettes/` and `src/shell/icons/`, keeping `@vanduo-oss/vd3` zero-third-party.
- `scripts/check-specs.mjs` enforces `openspec validate --specs --strict` (when `openspec` CLI is available) plus zero downstream-forbidden identifiers inside `openspec/specs/**` and `src/shell/**` / `scripts/shell/**`.
