import { describe, expect, it } from "vitest";
import {
  filterCategoriesForMode,
  resolveSidebarMode,
} from "@/shell/sidebarModes";
import type { SidebarModeConfig } from "@/shell/types";

const modes: SidebarModeConfig[] = [
  {
    id: "guides",
    label: "Guides",
    icon: "ph-compass",
    includeCategoryIds: ["guides"],
    routePrefixes: ["/guides/"],
  },
  {
    id: "reference",
    label: "Reference",
    icon: "ph-cube",
    excludeCategoryIds: ["guides"],
    routePrefixes: ["/reference/"],
  },
];

describe("sidebarModes", () => {
  it("resolves mode by route prefix and falls back to the first mode", () => {
    expect(resolveSidebarMode("/guides/getting-started", modes)?.id).toBe(
      "guides",
    );
    expect(resolveSidebarMode("/reference/components", modes)?.id).toBe(
      "reference",
    );
    expect(resolveSidebarMode("/other", modes)?.id).toBe("guides");
    expect(resolveSidebarMode("/", undefined)).toBeUndefined();
  });

  it("filters categories by includeCategoryIds or excludeCategoryIds", () => {
    const categories = [
      { id: "guides", title: "Guides" },
      { id: "components", title: "Components" },
    ];
    expect(
      filterCategoriesForMode(categories, modes[0]).map((c) => c.id),
    ).toEqual(["guides"]);
    expect(
      filterCategoriesForMode(categories, modes[1]).map((c) => c.id),
    ).toEqual(["components"]);
  });
});
