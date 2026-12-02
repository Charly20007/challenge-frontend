<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router'

const props = withDefaults(
  defineProps<{
    variant?: 'primary' | 'secondary' | 'ghost'
    type?: 'button' | 'submit'
    to?: RouteLocationRaw
    loading?: boolean
    disabled?: boolean
    block?: boolean
  }>(),
  { variant: 'primary', type: 'button', to: undefined, loading: false, disabled: false, block: false },
)

const classes = computed(() => [
  'relative inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold tracking-wide transition',
  'disabled:cursor-not-allowed disabled:opacity-50 active:scale-[0.98]',
  props.block && 'w-full',
  {
    primary: 'bg-mint-500 text-ink-900 hover:bg-mint-300 shadow-[0_8px_24px_-8px_rgb(0_227_194/0.6)]',
    secondary: 'bg-ink-900 text-white hover:bg-ink-800',
    ghost: 'bg-transparent text-ink-700 hover:bg-ink-100',
  }[props.variant],
])
</script>

<template>
  <NuxtLink v-if="to" :to="to" :class="classes">
    <slot />
  </NuxtLink>
  <button v-else :type="type" :class="classes" :disabled="disabled || loading" :aria-busy="loading">
    <span v-if="loading" class="absolute inset-0 flex items-center justify-center" aria-hidden="true">
      <span class="size-5 animate-spin rounded-full border-2 border-current border-r-transparent" />
    </span>
    <span :class="{ invisible: loading }" class="inline-flex items-center gap-2"><slot /></span>
  </button>
</template>
