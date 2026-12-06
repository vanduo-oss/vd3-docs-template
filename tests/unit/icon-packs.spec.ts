import { describe, expect, it } from "vitest";
import { ICON_ALIASES, resolveAlias } from "@/shell/icons/iconAliases";
import { DOCS_ICON_PACKS } from "@/shell/icons/iconPacks";

describe("DOCS_ICON_PACKS & ICON_ALIASES", () => {
  it("loads and resolves every ICON_ALIASES key across all 5 packs", async () => {
    for (const pack of DOCS_ICON_PACKS) {
      await pack.load?.();
    }

    const missing: string[] = [];
    for (const key of Object.keys(ICON_ALIASES)) {
      for (const pack of DOCS_ICON_PACKS) {
        const res = pack.resolve(key, { filled: false });
        if (!res) {
          missing.push(`${pack.key}:${key}`);
        }
      }
    }

    expect(missing, `Missing icon resolutions: ${missing.join(", ")}`).toEqual(
      [],
    );
  });

  it("maps double-chevron carousel keys cleanly across all 5 packs", () => {
    const expected = {
      "chevrons-left": {
        phosphor: "caret-double-left",
        lucide: "chevrons-left",
        "material-symbols": "keyboard-double-arrow-left",
        heroicons: "chevron-double-left",
        tabler: "chevrons-left",
      },
      "caret-double-left": {
        phosphor: "caret-double-left",
        lucide: "chevrons-left",
        "material-symbols": "keyboard-double-arrow-left",
        heroicons: "chevron-double-left",
        tabler: "chevrons-left",
      },
      "chevrons-right": {
        phosphor: "caret-double-right",
        lucide: "chevrons-right",
        "material-symbols": "keyboard-double-arrow-right",
        heroicons: "chevron-double-right",
        tabler: "chevrons-right",
      },
      "caret-double-right": {
        phosphor: "caret-double-right",
        lucide: "chevrons-right",
        "material-symbols": "keyboard-double-arrow-right",
        heroicons: "chevron-double-right",
        tabler: "chevrons-right",
      },
    } as const;

    for (const [key, perPack] of Object.entries(expected)) {
      expect(ICON_ALIASES[key]).toBeDefined();
      for (const [pack, mapped] of Object.entries(perPack)) {
        expect(resolveAlias(key, pack as keyof typeof perPack)).toBe(mapped);
      }
    }
  });

  it("resolves the double-chevron keys to real glyphs in every pack", async () => {
    for (const pack of DOCS_ICON_PACKS) {
      await pack.load?.();
    }

    for (const key of [
      "chevrons-left",
      "caret-double-left",
      "chevrons-right",
      "caret-double-right",
    ]) {
      for (const pack of DOCS_ICON_PACKS) {
        expect(
          pack.resolve(key, { filled: false }),
          `${pack.key} should resolve ${key}`,
        ).not.toBeNull();
      }
    }
  });

  it("maps clock to real clock glyphs while history stays on clock-counter-clockwise", () => {
    expect(ICON_ALIASES.clock).toEqual({
      phosphor: "clock",
      lucide: "clock",
      "material-symbols": "schedule",
      heroicons: "clock",
      tabler: "clock",
    });
    expect(resolveAlias("clock", "material-symbols")).toBe("schedule");
    expect(resolveAlias("clock", "lucide")).toBe("clock");
    // The counter-clockwise variant keeps its history mapping.
    expect(ICON_ALIASES["clock-counter-clockwise"]).toBeDefined();
    expect(resolveAlias("clock-counter-clockwise", "lucide")).toBe("history");
  });
});
