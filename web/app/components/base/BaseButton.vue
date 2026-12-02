<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router'

/** Botón del Figma: alto 44px, esquinas de 6px y texto en mayúsculas. */
const props = withDefaults(
  defineProps<{
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
    type?: 'button' | 'submit'
    to?: RouteLocationRaw
    loading?: boolean
    disabled?: boolean
    block?: boolean
  }>(),
  { variant: 'primary', type: 'button', to: undefined, loading: false, disabled: false, block: false },
)

const classes = computed(() => [
  'relative inline-flex h-11 items-center justify-center gap-2 rounded-md px-6 text-xs font-medium tracking-wide uppercase transition',
  'disabled:cursor-not-allowed active:scale-[0.99]',
  props.block && 'w-full',
  {
    primary: 'bg-mint-500 text-ink-900 hover:bg-mint-600 disabled:bg-mint-300/70 disabled:text-ink-500',
    secondary: 'bg-ink-900 text-white hover:bg-ink-800 disabled:opacity-50',
    outline: 'border border-ink-900 bg-white text-ink-900 hover:bg-ink-50 disabled:opacity-50',
    ghost: 'bg-transparent text-ink-700 hover:bg-ink-100 normal-case disabled:opacity-50',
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
