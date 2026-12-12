<script setup lang="ts">
const appVersion = __APP_VERSION__;

const releases = [
  {
    version: "2.0.1",
    date: "2026-12-12",
    summary:
      "Dev server serves the same Markdown routes as production, and page actions sit on the title row.",
    items: [
      "pnpm dev serves each nav route as .md plus /llms.txt and /llms-full.txt, and Open .md is available while developing.",
      "Copy as Markdown and Open .md share the page title row, and drop under the title when the column is narrow.",
      "Demo controls use .demo-control-row: a 13px gap, and ring buttons keep their offset margin.",
    ],
  },
  {
    version: "2.0.0",
    date: "2026-12-06",
    summary: "Starter aligned with @vanduo-oss/vd3 2.0.0.",
    items: [
      "package.json version is the template version downstream sites record when they sync the shell.",
    ],
  },
  {
    version: "1.1.0",
    date: "2026-12-04",
    summary:
      "Unified Fibonacci elevation ladder across Light and Dark modes, obsidian site dock contrast fix, and Level 0 GuideLinkCards polish.",
    items: [
      "Standardized .demo-card, .version-card, and section banners on Fibonacci --vd-shadow-* tokens in both Light and Dark themes.",
      "Fixed Light-mode obsidian site dock ink contrast and replaced hardcoded overlay/footer shadows with --vd-shadow-xl/2xl.",
      "Elevated nested GuideLinkCards into crisp Level 0 sub-cards with --vd-shadow-md hover lift and unclipped badges.",
    ],
  },
  {
    version: "1.0.0",
    date: "2026-12-03",
    summary: "Initial standalone documentation template release.",
    items: [
      "Isolated src/shell/ and scripts/shell/ boundary driven by src/docs.config.ts.",
      "Prerendered vite-ssg routes with canonical Fuse.js search index and sitemap.xml.",
      "Oola Studio Theme Customizer, split light/dark primaries, and bundled WOFF2 fonts.",
    ],
  },
];
</script>

<template>
  <section id="changelog" class="vd-container vd-p-6">
    <div class="changelog-header vd-mb-8">
      <h1 class="vd-mb-5">Changelog</h1>
      <p class="vd-text-secondary vd-m-0">
        Release history for this documentation template. Current version is v{{
          appVersion
        }}.
      </p>
    </div>

    <div class="vd-stack" data-gap="fib-21">
      <article
        v-for="release in releases"
        :key="release.version"
        class="vd-card version-card"
      >
        <div class="vd-card-header">
          <div
            class="vd-inline vd-gap-5"
            style="justify-content: space-between; align-items: center"
          >
            <h2 class="h5 vd-m-0">v{{ release.version }}</h2>
            <span class="vd-badge">{{ release.date }}</span>
          </div>
        </div>
        <div class="vd-card-body">
          <p class="vd-mb-5">{{ release.summary }}</p>
          <ul class="vd-m-0">
            <li v-for="item in release.items" :key="item">{{ item }}</li>
          </ul>
        </div>
      </article>
    </div>
  </section>
</template>
