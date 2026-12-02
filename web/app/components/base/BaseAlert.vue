<script setup lang="ts">
/** Avisos del Figma: azul (información), naranja (advertencia) y rojo (errores de API). */
withDefaults(
  defineProps<{
    variant?: 'error' | 'info' | 'warning' | 'success'
    title?: string
    message?: string
    dismissible?: boolean
  }>(),
  { variant: 'error', title: undefined, message: undefined, dismissible: false },
)
const emit = defineEmits<{ dismiss: [] }>()
</script>

<template>
  <div
    class="flex items-start gap-2 rounded-md px-3 py-2.5 text-[11px] leading-snug"
    :class="{
      'bg-danger-100 text-danger-600': variant === 'error',
      'bg-info-100 text-info-700': variant === 'info',
      'bg-warn-100 text-warn-700': variant === 'warning',
      'bg-mint-100 text-ink-900': variant === 'success',
    }"
    :role="variant === 'error' ? 'alert' : 'status'"
  >
    <AppIcon name="info" :size="16" class="mt-px shrink-0" />
    <div class="flex-1">
      <p v-if="title" class="font-bold">{{ title }}</p>
      <p v-if="message">{{ message }}</p>
      <slot />
    </div>
    <button v-if="dismissible" type="button" class="-m-0.5 rounded p-0.5 opacity-80 hover:opacity-100" aria-label="Cerrar aviso" @click="emit('dismiss')">
      <AppIcon name="close" :size="14" />
    </button>
  </div>
</template>
