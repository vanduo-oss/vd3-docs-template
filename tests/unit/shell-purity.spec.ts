import { describe, expect, it } from "vitest";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

function walk(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory()
      ? walk(join(dir, entry.name))
      : [join(dir, entry.name)],
  );
}

const FORBIDDEN =
  /@vanduo-oss\/vd3-(?:charts|flowchart)|vd3\.vanduo\.dev|Vd3Mark|Vd3BrandMark|vd3Catalog|\bcbun\b/;

describe("shell purity", () => {
  it("keeps src/shell and scripts/shell free of site-specific symbols", () => {
    const files = [...walk("src/shell"), ...walk("scripts/shell")].filter(
      (f) => !f.endsWith(".shell-sync.json"),
    );
    const leaks: string[] = [];
    for (const file of files) {
      const content = readFileSync(file, "utf8");
      if (FORBIDDEN.test(content)) leaks.push(file);
    }
    expect(leaks).toEqual([]);
  });
});
