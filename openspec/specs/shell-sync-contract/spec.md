# shell-sync-contract Specification

## Purpose
Upstream/downstream boundary keeping `src/shell/**` and `scripts/shell/**` generic and syncable.

## Requirements

### Requirement: upstream-shell-sync-boundary

`vd3-docs-template` is the upstream source of truth for `src/shell/**` and `scripts/shell/**`. Downstream documentation sites SHALL sync those directories read-only without local divergence, and shell files MUST contain zero downstream product packages, hostnames, brand marks, catalog symbols, or bundle identifiers.

#### Scenario: shell files remain generic and downstream-free

- **GIVEN** the files under `src/shell/**`, `scripts/shell/**`, and `openspec/specs/**`
- **WHEN** `scripts/check-specs.mjs` inspects them for downstream-only identifiers
- **THEN** zero forbidden downstream identifiers appear
