<script setup lang="ts">
import { ref } from "vue";
import { VdAlert, VdBadge, VdButton, VdTabs } from "@vanduo-oss/vd3";
import DocCodeSnippet from "@/shell/components/DocCodeSnippet.vue";

const activeTab = ref("overview");

const buttonVue = `<script setup lang="ts">
import { VdButton } from "@vanduo-oss/vd3";
<\/script>

<template>
  <VdButton variant="primary">Primary</VdButton>
  <VdButton variant="secondary">Secondary</VdButton>
</template>`;

const buttonHtml = `<button type="button" class="vd-btn vd-btn-primary">Primary</button>
<button type="button" class="vd-btn vd-btn-secondary">Secondary</button>`;
</script>

<template>
  <section id="components-example">
    <h1 class="demo-title">
      <i class="ph-bold ph-squares-four" aria-hidden="true"></i> Components
      Example
    </h1>
    <p class="vd-mb-6">
      Because documentation pages are standard Vue SFCs, you can render real
      interactive components right beside syntax-highlighted code snippets.
    </p>

    <div class="vd-card demo-card vd-mb-6">
      <div class="vd-card-header">
        <h2 class="h6 vd-m-0">Buttons &amp; Badges</h2>
      </div>
      <div class="vd-card-body">
        <div class="vd-inline vd-gap-3 vd-mb-4" style="flex-wrap: wrap">
          <VdButton variant="primary">Primary</VdButton>
          <VdButton variant="secondary">Secondary</VdButton>
          <VdButton variant="ghost">Ghost</VdButton>
          <VdBadge variant="primary">v1.9</VdBadge>
          <VdBadge variant="success">Ready</VdBadge>
        </div>
        <DocCodeSnippet :vue="buttonVue" :html="buttonHtml" />
      </div>
    </div>

    <div class="vd-card demo-card">
      <div class="vd-card-header">
        <h2 class="h6 vd-m-0">Tabs &amp; Alerts</h2>
      </div>
      <div class="vd-card-body">
        <VdTabs
          v-model="activeTab"
          :tabs="[
            { id: 'overview', label: 'Overview' },
            { id: 'tokens', label: 'Tokens' },
          ]"
        />
        <div class="vd-mt-4">
          <VdAlert v-if="activeTab === 'overview'" variant="info">
            Interactive tabs and alerts inherit your active theme primary
            automatically.
          </VdAlert>
          <VdAlert v-else variant="success">
            All spacing and color tokens resolve via <code>--vd-*</code> CSS
            custom properties.
          </VdAlert>
        </div>
      </div>
    </div>
  </section>
</template>
