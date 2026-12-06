<script setup lang="ts">
import { RouterLink } from "vue-router";
import { VdButton, VdCard, VdIcon } from "@vanduo-oss/vd3";
import ProjectBrandMark from "@/components/ProjectBrandMark.vue";
import { docsConfig } from "@/docs.config";

const openSearch = (): void => {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("vd:open-search"));
  }
};

const features = [
  {
    icon: "ph-lightning",
    title: "Static SSG & Search",
    desc: "Prerenders every route with vite-ssg and builds a canonical Fuse.js search index and sitemap.xml straight from dist/.",
  },
  {
    icon: "ph-palette",
    title: "Live Theme Studio",
    desc: "Includes split light/dark primaries, 24 Fibonacci & pluggable palette hues, bundled WOFF2 fonts, multi-icon packs, and a theme-reactive favicon.",
  },
  {
    icon: "ph-code",
    title: "Pure Vue SFC Pages",
    desc: "Author documentation in standard .vue components with live interactive demos, DocCodeSnippet tabs, and full TypeScript safety.",
  },
] as const;
</script>

<template>
  <section id="home" class="vd-container vd-py-12">
    <div
      class="vd-glass vd-shadow-xl vd-p-8 vd-mb-8"
      style="border-radius: var(--vd-radius-fib-21, 1.3125rem)"
    >
      <div class="vd-stack" data-gap="fib-13">
        <div class="vd-inline vd-gap-3" style="align-items: center">
          <ProjectBrandMark size="2.75rem" />
          <span class="vd-badge vd-badge-primary">Vue 3 + vite-ssg</span>
        </div>
        <h1 class="vd-m-0">{{ docsConfig.site.name }}</h1>
        <p class="vd-text-secondary vd-m-0" style="max-width: 42rem">
          {{ docsConfig.site.defaultDescription }}
        </p>
        <div class="vd-inline vd-gap-3" style="flex-wrap: wrap">
          <RouterLink to="/guides/getting-started" custom v-slot="{ navigate }">
            <VdButton variant="primary" size="lg" @click="navigate">
              Get Started
            </VdButton>
          </RouterLink>
          <RouterLink to="/docs" custom v-slot="{ navigate }">
            <VdButton variant="secondary" size="lg" @click="navigate">
              Browse Docs
            </VdButton>
          </RouterLink>
          <VdButton variant="ghost" size="lg" @click="openSearch">
            <VdIcon name="magnifying-glass" bold class="mr-2" />
            Search (Cmd+K)
          </VdButton>
        </div>
      </div>
    </div>

    <div class="vd-row vd-gap-5">
      <div
        v-for="item in features"
        :key="item.title"
        class="vd-col-12 vd-col-md-4"
      >
        <VdCard class="vd-glass h-100">
          <template #header>
            <div class="vd-inline vd-gap-2" style="align-items: center">
              <i
                :class="`ph-bold ${item.icon}`"
                style="color: var(--vd-color-primary)"
                aria-hidden="true"
              ></i>
              <h2 class="h6 vd-m-0">{{ item.title }}</h2>
            </div>
          </template>
          <p class="vd-text-secondary vd-m-0">{{ item.desc }}</p>
        </VdCard>
      </div>
    </div>
  </section>
</template>
