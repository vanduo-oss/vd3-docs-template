<script setup lang="ts">
import { VdIcon } from "@vanduo-oss/vd3";
import DocCodeSnippet from "@/shell/components/DocCodeSnippet.vue";

const configSnippet = `// src/docs.config.ts
import type { DocsConfig } from "./shell/types.ts";

export const docsConfig: DocsConfig = {
  site: {
    name: "Acme Docs",
    taglineTitle: "Acme Docs — Developer Guide",
    titleSuffix: "Acme Docs",
    defaultDescription: "Documentation for Acme.",
    subpageDescriptionTemplate: "{title} — Acme Docs",
    baseUrl: "https://docs.acme.dev",
  },
  brand: {
    wordmark: { lead: "Acme", accent: "Docs", accessibleName: "Acme Docs" },
  },
  dock: {
    storageKey: "acme-docs-dock",
    links: [
      { id: "home", label: "Home", icon: "house", to: "/" },
      { id: "docs", label: "Docs", icon: "book-open-text", to: "/docs" },
    ],
  },
  theme: {
    defaultPrimaryLight: "black",
    defaultPrimaryDark: "cyan",
    defaultFont: "nunito",
  },
};`;
</script>

<template>
  <section id="configuration">
    <h1 class="demo-title">
      <VdIcon name="sliders-horizontal" bold />
      Configuration
    </h1>
    <p class="vd-mb-6">
      The reusable shell in <code>src/shell/</code> reads your site metadata
      from <code>src/docs.config.ts</code>, your brand mark and favicon from
      <code>src/brand.ts</code>, and your sidebar tree from
      <code>src/nav.ts</code>.
    </p>

    <div class="vd-card demo-card vd-mb-6">
      <div class="vd-card-header">
        <h2 class="h6 vd-m-0">Site &amp; Shell Config (src/docs.config.ts)</h2>
      </div>
      <div class="vd-card-body">
        <p class="vd-mb-4">
          Keep <code>src/docs.config.ts</code> pure TypeScript (no
          <code>.vue</code> imports) so Node build scripts can read
          <code>site.baseUrl</code> and search overrides directly.
        </p>
        <DocCodeSnippet :js="configSnippet" default-open />
      </div>
    </div>

    <div class="vd-card demo-card">
      <div class="vd-card-header">
        <h2 class="h6 vd-m-0">Adding a New Page</h2>
      </div>
      <div class="vd-card-body">
        <ol class="vd-m-0">
          <li>
            Create a new <code>.vue</code> file under <code>src/pages/</code>.
          </li>
          <li>
            Add its entry to <code>src/nav.ts</code> (for sidebar &amp; search).
          </li>
          <li>Register its lazy import in <code>src/router.ts</code>.</li>
          <li>
            Run <code>pnpm run build &amp;&amp; pnpm run search:refresh</code>.
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>
