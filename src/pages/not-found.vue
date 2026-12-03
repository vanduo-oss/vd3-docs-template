<script setup lang="ts">
import { RouterLink } from "vue-router";
import { VdButton } from "@vanduo-oss/vd3";
</script>

<template>
  <section class="vd-container vd-py-12" style="text-align: center">
    <h1 class="vd-mb-3">404 — Page Not Found</h1>
    <p class="vd-text-secondary vd-mb-6">
      The requested documentation route could not be found.
    </p>
    <RouterLink to="/" custom v-slot="{ navigate }">
      <VdButton variant="primary" @click="navigate">Back to Home</VdButton>
    </RouterLink>
  </section>
</template>
