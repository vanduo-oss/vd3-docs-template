<script setup lang="ts">
import { VdIcon } from "@vanduo-oss/vd3";
import DocCodeSnippet from "@/shell/components/DocCodeSnippet.vue";
import GuideLinkCards from "@/shell/components/GuideLinkCards.vue";

const installShell = `# Clone or create from GitHub Template
git clone https://github.com/vanduo-oss/vd3-docs-template.git my-docs
cd my-docs

# Enable pnpm via Corepack and install dependencies
corepack enable
pnpm install
pnpm run dev`;

const buildShell = `# Build static SSG output + sitemap.xml + search-index.json
pnpm run build

# Refresh committed search index after changing copy or nav.ts
pnpm run search:refresh`;

const nextLinks = [
  {
    to: "/guides/configuration",
    icon: "ph-sliders-horizontal",
    title: "Configuration",
    desc: "Edit src/docs.config.ts, src/brand.ts, and src/nav.ts for your project.",
    badge: "Next",
  },
  {
    to: "/reference/components",
    icon: "ph-squares-four",
    title: "Components Example",
    desc: "See interactive @vanduo-oss/vd3 demos inside a documentation page.",
    badge: "Reference",
  },
];
</script>

<template>
  <section id="getting-started">
    <h1 class="demo-title">
      <VdIcon name="rocket-launch" bold /> Getting
      Started
    </h1>
    <p class="vd-mb-6">
      This template gives you a complete Vue 3 +
      <code>vite-ssg</code> documentation site powered by
      <code>@vanduo-oss/vd3</code>, with zero external theme packages required.
      You own every file locally.
    </p>

    <div class="vd-card demo-card vd-mb-6">
      <div class="vd-card-header">
        <h2 class="h6 vd-m-0">1. Install and run locally</h2>
      </div>
      <div class="vd-card-body">
        <p class="vd-mb-4">
          Requires Node.js 26+ and pnpm 10+ (via <code>corepack enable</code>).
        </p>
        <DocCodeSnippet :shell="installShell" default-open />
      </div>
    </div>

    <div class="vd-card demo-card vd-mb-6">
      <div class="vd-card-header">
        <h2 class="h6 vd-m-0">2. Build static HTML and search index</h2>
      </div>
      <div class="vd-card-body">
        <p class="vd-mb-4">
          <code>pnpm run build</code> prerenders all routes from
          <code>src/router.ts</code> into <code>dist/</code>, then generates
          <code>dist/sitemap.xml</code> and
          <code>dist/search/search-index.json</code>.
        </p>
        <DocCodeSnippet :shell="buildShell" default-open />
      </div>
    </div>

    <GuideLinkCards title="Next Steps" :links="nextLinks" />
  </section>
</template>
