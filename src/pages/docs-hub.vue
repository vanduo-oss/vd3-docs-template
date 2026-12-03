<script setup lang="ts">
import GuideLinkCards from "@/shell/components/GuideLinkCards.vue";

const guideLinks = [
  {
    to: "/guides/getting-started",
    icon: "ph-rocket-launch",
    title: "Getting Started",
    desc: "Clone the template, install dependencies, and run your local dev server.",
    badge: "Guide",
  },
  {
    to: "/guides/configuration",
    icon: "ph-sliders-horizontal",
    title: "Configuration",
    desc: "Customize site metadata, dock links, sidebar modes, and navigation.",
    badge: "Guide",
  },
  {
    to: "/guides/theming",
    icon: "ph-palette",
    title: "Theming & Fonts",
    desc: "Configure split light/dark primaries, neutral scales, and bundled WOFF2 fonts.",
    badge: "Guide",
  },
];

const referenceLinks = [
  {
    to: "/reference/components",
    icon: "ph-squares-four",
    title: "Components Example",
    desc: "Live interactive @vanduo-oss/vd3 component demos with copyable snippets.",
    badge: "Reference",
  },
  {
    to: "/reference/layouts",
    icon: "ph-layout",
    title: "Layout Patterns",
    desc: "Grid, stack, glass card, and cross-link patterns for documentation pages.",
    badge: "Reference",
  },
];
</script>

<template>
  <section id="docs-landing" class="vd-container vd-py-10">
    <div
      class="about-header vd-glass vd-p-8 vd-mb-8"
      style="border-radius: 1.25rem"
    >
      <h1 class="vd-mb-2">Documentation</h1>
      <p class="vd-text-secondary vd-m-0">
        Explore setup guides and live component references built on the reusable
        VD3 documentation shell.
      </p>
    </div>

    <div class="vd-stack" data-gap="fib-21">
      <GuideLinkCards title="Guides" icon="ph-compass" :links="guideLinks" />
      <GuideLinkCards
        title="Reference"
        icon="ph-cube"
        :links="referenceLinks"
      />
    </div>
  </section>
</template>
