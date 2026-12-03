import { describe, expect, it } from "vitest";
import { flushPromises, mount } from "@vue/test-utils";
import { createPinia, setActivePinia } from "pinia";
import { createMemoryHistory, createRouter } from "vue-router";
import { docsConfig } from "@/docs.config";
import VdSiteDock from "@/shell/layout/VdSiteDock.vue";

describe("VdSiteDock", () => {
  it("renders configured wordmark and dock links", async () => {
    setActivePinia(createPinia());
    const router = createRouter({
      history: createMemoryHistory(),
      routes: [
        { path: "/", component: { template: "<div>home</div>" } },
        { path: "/docs", component: { template: "<div>docs</div>" } },
        { path: "/changelog", component: { template: "<div>changelog</div>" } },
      ],
    });
    await router.push("/");
    await router.isReady();

    const wrapper = mount(VdSiteDock, {
      global: {
        plugins: [router],
        stubs: {
          VdThemeSwitcher: true,
          VdThemeCustomizer: true,
          VdIcon: true,
        },
      },
    });
    await flushPromises();
    expect(wrapper.text()).toContain(docsConfig.brand.wordmark.lead);
    for (const link of docsConfig.dock.links) {
      expect(wrapper.find(`button[aria-label="${link.label}"]`).exists()).toBe(
        true,
      );
    }
    wrapper.unmount();
  });
});
