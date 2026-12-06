import type { RouteRecordRaw } from "vue-router";
import { nav } from "@/nav";

const HomePage = () => import("@/pages/home.vue");
const DocsHubPage = () => import("@/pages/docs-hub.vue");
const ChangelogPage = () => import("@/pages/changelog.vue");
const NotFoundPage = () => import("@/pages/not-found.vue");

const GettingStartedPage = () => import("@/pages/guides/GettingStarted.vue");
const ConfigurationPage = () => import("@/pages/guides/Configuration.vue");
const ThemingPage = () => import("@/pages/guides/Theming.vue");

const ComponentsExamplePage = () =>
  import("@/pages/reference/ComponentsExample.vue");
const LayoutPatternsPage = () => import("@/pages/reference/LayoutPatterns.vue");

const sectionPages: Record<string, ReturnType<typeof definePage>> = {
  "getting-started": GettingStartedPage,
  configuration: ConfigurationPage,
  theming: ThemingPage,
  "components-example": ComponentsExamplePage,
  "layout-patterns": LayoutPatternsPage,
};

function definePage(loader: () => Promise<unknown>) {
  return loader;
}

export function buildRoutes(): RouteRecordRaw[] {
  const routes: RouteRecordRaw[] = [
    {
      path: "/",
      name: "home",
      component: HomePage,
      meta: { title: "Home", layout: "page" },
    },
    {
      path: "/docs",
      name: "docs",
      component: DocsHubPage,
      meta: { title: "Documentation", layout: "page" },
    },
    {
      path: "/changelog",
      name: "changelog",
      component: ChangelogPage,
      meta: { title: "Changelog", layout: "page" },
    },
  ];

  for (const page of nav.pages) {
    for (const child of page.children ?? []) {
      const component = sectionPages[child.id];
      if (!component) continue;
      routes.push({
        path: child.route,
        name: child.id,
        component,
        meta: {
          title: `${child.title} — ${page.title}`,
          category: page.title,
          layout: "child",
        },
      });
    }
  }

  for (const tab of nav.tabs) {
    for (const category of tab.categories) {
      for (const section of category.sections) {
        const component = sectionPages[section.id];
        if (!component) continue;
        routes.push({
          path: section.route,
          name: section.id,
          component,
          meta: { title: section.title, layout: "docs" },
        });
      }
    }
  }

  routes.push({
    path: "/:pathMatch(.*)*",
    name: "not-found",
    component: NotFoundPage,
    meta: { title: "Not Found", layout: "page" },
  });

  return routes;
}
