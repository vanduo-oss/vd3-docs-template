<script setup lang="ts">
withDefaults(
  defineProps<{
    size?: string;
    decorative?: boolean;
  }>(),
  {
    size: "3.25rem",
    decorative: true,
  },
);
</script>

<template>
  <span
    class="vd-brand-mark"
    :style="{ width: size, height: size, display: 'inline-flex' }"
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      width="100%"
      height="100%"
      :aria-hidden="decorative ? 'true' : undefined"
      :role="decorative ? undefined : 'img'"
    >
      <rect
        x="10"
        y="10"
        width="44"
        height="44"
        rx="12"
        transform="rotate(45 32 32)"
        fill="var(--vd-brand-outer, #bbfff8)"
        fill-opacity="0.22"
        stroke="var(--vd-brand-mid, #56d4ca)"
        stroke-width="2.5"
      />
      <rect
        x="18"
        y="18"
        width="28"
        height="28"
        rx="8"
        transform="rotate(45 32 32)"
        fill="var(--vd-brand-mid, #56d4ca)"
        fill-opacity="0.4"
        stroke="var(--vd-brand-outer, #bbfff8)"
        stroke-width="2"
      />
      <circle
        cx="32"
        cy="32"
        r="7"
        fill="var(--vd-brand-dark, #176e69)"
        stroke="var(--vd-brand-outer, #e9fffc)"
        stroke-width="1.8"
      />
    </svg>
  </span>
</template>
