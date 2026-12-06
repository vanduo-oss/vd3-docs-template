#!/usr/bin/env node
/**
 * Spec drift & shell purity guard for vd3-docs-template.
 *
 * Ensures openspec/specs/ passes strict validation (when openspec CLI is
 * available) and confirms zero downstream-only identifiers leak into
 * openspec/specs/, src/shell/, or scripts/shell/.
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { join, resolve } from "node:path";

const root = process.cwd();
const FORBIDDEN =
  /@vanduo-oss\/vd3-(?:charts|flowchart)|vd3\.vanduo\.dev|Vd3Mark|Vd3BrandMark|vd3Catalog|\bcbun\b/;

function walk(dir) {
  if (!existsSync(dir)) return [];
  const out = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else out.push(full);
  }
  return out;
}

const dirsToScan = ["openspec/specs", "src/shell", "scripts/shell"];
const violations = [];
for (const relDir of dirsToScan) {
  for (const file of walk(resolve(root, relDir))) {
    const text = readFileSync(file, "utf8");
    const match = text.match(FORBIDDEN);
    if (match) {
      violations.push(
        `${file.slice(root.length + 1)}: contains downstream-only identifier "${match[0]}"`,
      );
    }
  }
}

if (violations.length) {
  throw new Error(
    `Template spec/shell purity check failed:\n  ${violations.join("\n  ")}`,
  );
}

const which = spawnSync("openspec", ["--version"], { encoding: "utf8" });
if (which.status === 0) {
  const res = spawnSync("openspec", ["validate", "--specs", "--strict"], {
    stdio: "inherit",
  });
  if (res.status !== 0) {
    throw new Error("openspec validate --specs --strict failed.");
  }
} else if (process.argv.includes("--require-cli")) {
  throw new Error("openspec CLI not found on PATH (--require-cli).");
} else {
  process.stdout.write(
    "Note: openspec CLI not on PATH; skipped CLI validation.\n",
  );
}

process.stdout.write(
  "✅ template specs & shell purity check passed (0 downstream leaks).\n",
);
