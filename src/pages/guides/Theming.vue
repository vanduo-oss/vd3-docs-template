<script setup lang="ts">
import { VdIcon } from "@vanduo-oss/vd3";
import DocCodeSnippet from "@/shell/components/DocCodeSnippet.vue";

const themeSnippet = `theme: {
  storagePrefix: "acme-",
  defaultPrimaryLight: "black",
  defaultPrimaryDark: "cyan",
  defaultFont: "nunito",
  neutralLight: "stone",
  neutralDark: "charcoal",
}`;
</script>

<template>
  <section id="theming">
    <h1 class="demo-title">
      <VdIcon name="palette" bold /> Theming &amp; Fonts
    </h1>
    <p class="vd-mb-6">
      The site dock ships with a live Theme Switcher (System / Light / Dark) and
      the Oola Studio <code>VdThemeCustomizer</code> supporting 24 primary hues,
      split light/dark defaults, neutral palettes, border radius, motion mode,
      and bundled WOFF2 fonts.
    </p>

    <div class="vd-card demo-card vd-mb-6">
      <div class="vd-card-header">
        <h2 class="h6 vd-m-0">Split Light &amp; Dark Defaults</h2>
      </div>
      <div class="vd-card-body">
        <p class="vd-mb-4">
          Configure your first-visit defaults in
          <code>src/docs.config.ts</code>. Bundled WOFF2 fonts live in
          <code>public/fonts/</code> so font switching works completely offline.
        </p>
        <DocCodeSnippet :js="themeSnippet" default-open />
      </div>
    </div>
  </section>
</template>
