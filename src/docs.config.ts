import type { DocsConfig } from "./shell/types.ts";

export const docsConfig: DocsConfig = {
  site: {
    name: "Project Docs",
    taglineTitle: "Project Docs — Modern Documentation Starter",
    titleSuffix: "Project Docs",
    defaultDescription:
      "Fast, accessible static documentation powered by Vue 3, vite-ssg, and @vanduo-oss/vd3.",
    subpageDescriptionTemplate:
      "{title} — Project Docs documentation and live interactive guides.",
    baseUrl: "https://docs.example.com",
  },
  brand: {
    wordmark: {
      lead: "Project",
      accent: "Docs",
      accessibleName: "Project Docs",
    },
  },
  dock: {
    storageKey: "project-docs-site-dock",
    links: [
      { id: "home", label: "Home", icon: "house", to: "/" },
      {
        id: "docs",
        label: "Documentation",
        narrowLabel: "Docs",
        icon: "book-open-text",
        to: "/docs",
      },
      {
        id: "changelog",
        label: "Changelog",
        icon: "clock-counter-clockwise",
        to: "/changelog",
      },
    ],
  },
  sidebar: {
    modes: [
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
        includeCategoryIds: ["reference"],
        routePrefixes: ["/reference/"],
      },
    ],
  },
  theme: {
    defaultPrimaryLight: "black",
    defaultPrimaryDark: "cyan",
    defaultFont: "nunito",
    neutralLight: "stone",
    neutralDark: "charcoal",
  },
};
