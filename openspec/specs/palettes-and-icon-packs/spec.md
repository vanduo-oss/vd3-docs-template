# palettes-and-icon-packs Specification

## Purpose
Self-hosted external color palettes and icon pack adapters owned exclusively by the docs shell.

## Requirements

### Requirement: self-hosted-docs-palettes-and-icon-packs

The docs shell SHALL self-host external palettes (`fibonacci`, `open-color`, `radix`, `catppuccin` with full 0–9 ramps under `src/shell/styles/palettes/`) and 5 icon packs (`phosphor`, `lucide`, `material-symbols`, `heroicons`, `tabler` under `src/shell/icons/`), registering them via `paletteOptions` and `iconPackOptions` so `@vanduo-oss/vd3` remains third-party-free.

#### Scenario: shell registers palettes and icon packs at bootstrap

- **GIVEN** `src/shell/bootstrap.ts`
- **WHEN** the app initializes
- **THEN** all 4 palettes and 5 icon packs are registered and switchable without third-party assets inside `@vanduo-oss/vd3`
