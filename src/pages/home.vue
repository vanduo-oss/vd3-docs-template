<script setup lang="ts">
import { RouterLink } from "vue-router";
import {
  VdButton,
  VdGoldenBento,
  VdGoldenSection,
  VdIcon,
} from "@vanduo-oss/vd3";
import ProjectBrandMark from "@/components/ProjectBrandMark.vue";
import { docsConfig } from "@/docs.config";

const openSearch = (): void => {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("vd:open-search"));
  }
};

const starterTiles = [
  {
    eyebrow: "PURE VUE SFC",
    tag: ".vd-surface-spiral",
    title: "Author in Standard .vue Pages",
    lead: "Replace this tile with your primary product story, interactive playground, or architecture diagram.",
    surface: "spiral" as const,
  },
  {
    eyebrow: "AGENT READY",
    tag: "*.md + /llms.txt",
    title: "Dual Human & Agent Outputs",
    lead: "Every HTML route automatically emits a clean Markdown sibling plus /llms.txt.",
    surface: "mesh" as const,
  },
  {
    eyebrow: "ZERO DRIFT",
    tag: "test:content",
    title: "Canonical Search & Sitemap",
    lead: "Search index and sitemap read directly from prerendered dist/ HTML.",
    surface: "aurora" as const,
  },
] as const;
</script>

<template>
  <section id="home" class="starter-home">
    <div class="vd-container-responsive starter-hero">
      <div class="vd-glass vd-glass-8 vd-shadow-xl starter-hero-card">
        <div class="vd-stack" data-gap="fib-13">
          <div class="vd-d-flex items-center" style="gap: 0.75rem">
            <ProjectBrandMark size="2.75rem" />
            <span class="vd-badge vd-badge-primary">Vue 3 + vite-ssg</span>
          </div>
          <h1 class="vd-m-0">{{ docsConfig.site.name }}</h1>
          <p class="vd-text-secondary vd-m-0" style="max-width: 42rem">
            {{ docsConfig.site.defaultDescription }}
          </p>
          <div class="vd-d-flex" style="flex-wrap: wrap; gap: 0.75rem">
            <RouterLink
              to="/guides/getting-started"
              custom
              v-slot="{ navigate }"
            >
              <VdButton variant="primary" size="lg" @click="navigate">
                <VdIcon name="rocket-launch" /> Get Started
              </VdButton>
            </RouterLink>
            <RouterLink to="/docs" custom v-slot="{ navigate }">
              <VdButton variant="secondary" size="lg" @click="navigate">
                <VdIcon name="book-open-text" /> Browse Docs
              </VdButton>
            </RouterLink>
            <VdButton variant="ghost" size="lg" @click="openSearch">
              <VdIcon name="magnifying-glass" bold /> Search (Cmd+K)
            </VdButton>
          </div>
        </div>
      </div>
    </div>

    <!-- Section 1: Golden Row (replace with your story) -->
    <div class="vd-container-responsive starter-stage">
      <VdGoldenSection
        variant="row"
        surface="grid"
        eyebrow="01 · STARTER ARCHITECTURE"
        tag=".vd-surface-grid"
        title="Static SSG, Search & Agent Markdown"
      >
        <template #lead>
          Replace this golden section with your project overview. Every
          proportion follows the Fibonacci sequence and the 1 : 1.618 golden
          ratio.
        </template>

        <ul class="vd-golden-section-list">
          <li>
            <strong>Canonical SSG Pipeline</strong> — Prerenders every route in
            <code>src/nav.ts</code> with <code>vite-ssg</code>.
          </li>
          <li>
            <strong>Agent-Native Endpoints</strong> — Emits sibling
            <code>.md</code> pages and <code>/llms.txt</code> from the exact
            HTML humans read.
          </li>
        </ul>

        <template #actions>
          <RouterLink to="/guides/getting-started" class="vd-btn vd-btn-ink">
            <VdIcon name="rocket-launch" /> Getting Started
          </RouterLink>
          <RouterLink to="/guides/configuration" class="vd-btn vd-btn-outline">
            <VdIcon name="sliders-horizontal" /> Configuration
          </RouterLink>
        </template>

        <template #aside>
          <div class="vd-golden-section-spec-block">
            <div class="vd-golden-section-spec-header">
              <strong>Starter Pipeline</strong>
              <code class="vd-golden-section-tag">1fr : 1.618fr</code>
            </div>
            <hr class="vd-golden-section-divider" />
            <p class="vd-text-secondary vd-m-0">
              Use the 1.618 major panel for interactive previews, architecture
              ledgers, or key metrics.
            </p>
          </div>
        </template>
      </VdGoldenSection>
    </div>

    <!-- Section 2: Reversed Golden Row (replace with your story) -->
    <div class="vd-container-responsive starter-stage">
      <VdGoldenSection
        variant="row"
        reversed
        surface="dots"
        eyebrow="02 · THEME STUDIO & TOKENS"
        tag=".vd-surface-dots"
        title="Live Theme Studio & Pluggable Packs"
      >
        <template #lead>
          Ships split light/dark primaries, 24 Fibonacci and external palette
          scales, 5 icon packs, and a theme-reactive favicon out of the box.
        </template>

        <ul class="vd-golden-section-list">
          <li>
            <strong>Self-Hosted Palettes</strong> — Switch between Fibonacci,
            Open Color, Radix, and Catppuccin.
          </li>
          <li>
            <strong>Five Icon Packs</strong> — Phosphor, Lucide, Material
            Symbols, Heroicons, and Tabler ready in the shell.
          </li>
        </ul>

        <template #actions>
          <RouterLink to="/guides/theming" class="vd-btn vd-btn-ink">
            <VdIcon name="palette" /> Theming Guide
          </RouterLink>
        </template>

        <template #aside>
          <div class="vd-golden-section-spec-block">
            <div class="vd-golden-section-spec-header">
              <strong>Theme Attributes</strong>
              <code class="vd-golden-section-tag">data-*</code>
            </div>
            <hr class="vd-golden-section-divider" />
            <div class="vd-d-flex" style="flex-wrap: wrap; gap: 0.5rem">
              <code>data-palette</code>
              <code>data-theme</code>
              <code>data-primary</code>
              <code>data-neutral</code>
              <code>data-radius</code>
              <code>data-font</code>
            </div>
          </div>
        </template>
      </VdGoldenSection>
    </div>

    <!-- Section 3: Golden Bento (replace with your story) -->
    <div class="vd-container-responsive starter-stage starter-stage-last">
      <VdGoldenBento label="Starter feature highlights">
        <VdGoldenSection
          v-for="tile in starterTiles"
          :key="tile.title"
          variant="tile"
          :surface="tile.surface"
          :eyebrow="tile.eyebrow"
          :tag="tile.tag"
          :title="tile.title"
          as="article"
        >
          <template #lead>{{ tile.lead }}</template>
          <template #actions>
            <RouterLink
              to="/reference/components"
              class="vd-btn vd-btn-ink vd-btn-sm"
            >
              <VdIcon name="code" /> View Reference
            </RouterLink>
          </template>
        </VdGoldenSection>
      </VdGoldenBento>
    </div>
  </section>
</template>

<style scoped>
.starter-hero {
  padding-top: var(--vd-space-fib-34, 2.125rem);
}

.starter-hero-card {
  border-radius: var(--vd-radius-fib-21, 1.3125rem);
  padding: clamp(1.5rem, 3.8vw, var(--vd-space-fib-55, 3.4375rem));
}

.starter-stage {
  padding-top: var(--vd-space-fib-55, 3.4375rem);
}

.starter-stage-last {
  padding-bottom: var(--vd-space-fib-55, 3.4375rem);
}
</style>
