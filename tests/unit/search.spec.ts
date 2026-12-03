import { beforeEach, describe, expect, it } from "vitest";
import { createPinia, setActivePinia } from "pinia";
import {
  __setSearchDocumentsForTests,
  useSearchStore,
} from "@/shell/stores/search";

describe("search store", () => {
  beforeEach(() => {
    setActivePinia(createPinia());
    __setSearchDocumentsForTests([
      {
        id: "getting-started",
        title: "Getting Started",
        route: "/guides/getting-started",
        category: "Guides",
        tab: "documentation",
        tabTitle: "Documentation",
        keywords: ["install", "clone"],
        headings: ["Install and run locally"],
        bodyText: "Clone and run pnpm dev.",
      },
    ]);
  });

  it("returns matching hits for queries >= 2 chars", async () => {
    const store = useSearchStore();
    expect(await store.runSearchNow("a")).toEqual([]);
    const hits = await store.runSearchNow("Getting Started");
    expect(hits.length).toBe(1);
    expect(hits[0]?.route).toBe("/guides/getting-started");
  });
});
