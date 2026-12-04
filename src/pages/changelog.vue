<script setup lang="ts">
const releases = [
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
  <section id="changelog" class="vd-container vd-py-10">
    <div class="changelog-header vd-p-8 vd-mb-8">
      <h1 class="vd-mb-2">Changelog</h1>
      <p class="vd-text-secondary vd-m-0">
        Release history for this documentation site.
      </p>
    </div>

    <div class="vd-stack" data-gap="fib-13">
      <article
        v-for="release in releases"
        :key="release.version"
        class="vd-card version-card"
      >
        <div class="vd-card-header">
          <div
            class="vd-inline vd-gap-3"
            style="justify-content: space-between; align-items: center"
          >
            <h2 class="h5 vd-m-0">v{{ release.version }}</h2>
            <span class="vd-badge">{{ release.date }}</span>
          </div>
        </div>
        <div class="vd-card-body">
          <p class="vd-mb-3">{{ release.summary }}</p>
          <ul class="vd-m-0">
            <li v-for="item in release.items" :key="item">{{ item }}</li>
          </ul>
        </div>
      </article>
    </div>
  </section>
</template>
