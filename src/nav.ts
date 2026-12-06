import type { NavSection, NavTree } from "./shell/types.ts";

export type {
  NavCategory,
  NavPage,
  NavSection,
  NavTab,
  NavTree,
} from "./shell/types.ts";

export const nav: NavTree = {
  pages: [
    {
      id: "home",
      title: "Home",
      route: "/",
      icon: "house",
      keywords: ["home", "overview", "docs"],
    },
    {
      id: "docs",
      title: "Documentation",
      route: "/docs",
      icon: "book-open-text",
      keywords: ["docs", "documentation", "guides", "reference"],
    },
    {
      id: "changelog",
      title: "Changelog",
      route: "/changelog",
      icon: "clock-counter-clockwise",
      keywords: ["changelog", "releases", "history"],
    },
  ],
  tabs: [
    {
      id: "documentation",
      title: "Documentation",
      icon: "book",
      categories: [
        {
          id: "guides",
          title: "Guides",
          icon: "compass",
          sections: [
            {
              id: "getting-started",
              title: "Getting Started",
              route: "/guides/getting-started",
              icon: "rocket-launch",
              keywords: ["install", "setup", "quickstart", "clone", "vite-ssg"],
            },
            {
              id: "configuration",
              title: "Configuration",
              route: "/guides/configuration",
              icon: "sliders-horizontal",
              keywords: [
                "docs.config.ts",
                "nav.ts",
                "brand",
                "sidebar",
                "dock",
              ],
            },
            {
              id: "theming",
              title: "Theming & Fonts",
              route: "/guides/theming",
              icon: "palette",
              keywords: ["theme", "dark mode", "tokens", "fonts", "customizer"],
            },
          ],
        },
        {
          id: "reference",
          title: "Reference",
          icon: "cube",
          sections: [
            {
              id: "components-example",
              title: "Components Example",
              route: "/reference/components",
              icon: "squares-four",
              keywords: ["button", "card", "tabs", "alert", "code snippet"],
            },
            {
              id: "layout-patterns",
              title: "Layout Patterns",
              route: "/reference/layouts",
              icon: "layout",
              keywords: ["grid", "stack", "cards", "guide links"],
            },
          ],
        },
      ],
    },
  ],
};

export const flattenNav = (tree: NavTree): NavSection[] => {
  const sections: NavSection[] = [];
  for (const page of tree.pages) {
    if (page.children?.length) {
      sections.push(...page.children);
    }
  }
  for (const tab of tree.tabs) {
    for (const category of tab.categories) {
      for (const section of category.sections) {
        sections.push(section);
      }
    }
  }
  return sections;
};
