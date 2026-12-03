import { describe, expect, it } from "vitest";
import { createMemoryHistory, createRouter } from "vue-router";
import { createNavigation } from "@/shell/navigation";
import { buildRoutes } from "@/router";

describe("navigation & router", () => {
  it("tracks pending state and builds all routes cleanly", async () => {
    const router = createRouter({
      history: createMemoryHistory(),
      routes: buildRoutes(),
    });
    const nav = createNavigation(router, true);
    await router.push("/");
    await router.isReady();
    expect(nav.pending.value).toBeNull();
    await router.push("/guides/getting-started");
    expect(nav.pending.value).toBeNull();
    nav.dispose();
  });
});
