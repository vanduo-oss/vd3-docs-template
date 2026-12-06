<script setup lang="ts">
import { VdIcon } from "@vanduo-oss/vd3";
import DocCodeSnippet from "@/shell/components/DocCodeSnippet.vue";
import GuideLinkCards from "@/shell/components/GuideLinkCards.vue";

const gridHtml = `<div class="vd-row vd-gap-5">
  <div class="vd-col-12 vd-col-md-4"><div class="vd-card"><div class="vd-card-body">One</div></div></div>
  <div class="vd-col-12 vd-col-md-4"><div class="vd-card"><div class="vd-card-body">Two</div></div></div>
  <div class="vd-col-12 vd-col-md-4"><div class="vd-card"><div class="vd-card-body">Three</div></div></div>
</div>`;

const related = [
  {
    to: "/guides/getting-started",
    icon: "ph-rocket-launch",
    title: "Getting Started",
    desc: "Install and run the starter locally.",
    badge: "Guide",
  },
  {
    to: "/reference/components",
    icon: "ph-squares-four",
    title: "Components Example",
    desc: "Interactive component showcase.",
    badge: "Reference",
  },
];
</script>

<template>
  <section id="layout-patterns">
    <h1 class="demo-title">
      <VdIcon name="layout" bold /> Layout Patterns
    </h1>
    <p class="vd-mb-6">
      Combine VD3 responsive grid classes with <code>GuideLinkCards</code> for
      clean, accessible documentation layouts.
    </p>

    <div class="vd-card demo-card vd-mb-6">
      <div class="vd-card-header">
        <h2 class="h6 vd-m-0">Three-Column Card Grid</h2>
      </div>
      <div class="vd-card-body">
        <div class="vd-row vd-gap-5 vd-mb-4">
          <div class="vd-col-12 vd-col-md-4">
            <div class="vd-card"><div class="vd-card-body">One</div></div>
          </div>
          <div class="vd-col-12 vd-col-md-4">
            <div class="vd-card"><div class="vd-card-body">Two</div></div>
          </div>
          <div class="vd-col-12 vd-col-md-4">
            <div class="vd-card"><div class="vd-card-body">Three</div></div>
          </div>
        </div>
        <DocCodeSnippet :html="gridHtml" />
      </div>
    </div>

    <GuideLinkCards title="Related Pages" :links="related" />
  </section>
</template>
