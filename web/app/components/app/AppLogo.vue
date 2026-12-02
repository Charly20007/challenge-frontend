<script setup lang="ts">
/** Marca de Kambista simplificada (isotipo "K" + nombre), según el Figma. */
withDefaults(defineProps<{ light?: boolean; size?: 'sm' | 'md' | 'lg' }>(), { light: false, size: 'md' })
</script>

<template>
  <span class="inline-flex items-center gap-2 font-bold tracking-tight" :class="{ 'text-lg': size === 'sm', 'text-xl': size === 'md', 'text-4xl': size === 'lg' }">
    <svg :class="size === 'lg' ? 'size-12' : size === 'md' ? 'size-7' : 'size-6'" viewBox="0 0 32 32" aria-hidden="true">
      <defs>
        <linearGradient id="kb-k" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stop-color="#2bb6e8" />
          <stop offset="1" stop-color="#62e1c4" />
        </linearGradient>
      </defs>
      <path d="M5 3h6v26H5zM11 16L24 3h7L17 17l14 12h-8z" fill="url(#kb-k)" />
    </svg>
    <span :class="light ? 'text-white' : 'text-ink-900'">Kambista</span>
  </span>
</template>
