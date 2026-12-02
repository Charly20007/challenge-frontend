<script setup lang="ts">
withDefaults(defineProps<{ dark?: boolean }>(), { dark: false })
</script>

<template>
  <span class="inline-flex items-center gap-2 text-xl font-extrabold tracking-tight">
    <svg class="size-8" viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx="16" :fill="dark ? '#00e3c2' : '#060f26'" />
      <path
        d="M20 16v32M20 32l16-16M26 30l14 18"
        :stroke="dark ? '#060f26' : '#00e3c2'"
        stroke-width="6"
        stroke-linecap="round"
        stroke-linejoin="round"
        fill="none"
      />
    </svg>
    <span :class="dark ? 'text-white' : 'text-ink-900'">kambista</span>
  </span>
</template>
