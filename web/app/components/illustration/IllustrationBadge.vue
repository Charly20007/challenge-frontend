<script setup lang="ts">
/**
 * Ilustración simple hecha con íconos, en lugar de las imágenes 3D del Figma
 * (no se incluyen sus recursos gráficos en el repositorio).
 */
withDefaults(defineProps<{ icon: 'phone' | 'wallet' | 'document' | 'sparkles'; size?: 'md' | 'lg' }>(), { size: 'md' })
</script>

<template>
  <div
    class="relative grid place-items-center rounded-full bg-mint-100 text-ink-900"
    :class="size === 'lg' ? 'size-28' : 'size-20'"
    aria-hidden="true"
  >
    <AppIcon :name="icon" :size="size === 'lg' ? 52 : 36" />
    <span class="absolute right-1 bottom-1 grid size-7 place-items-center rounded-full bg-white text-mint-600 shadow">
      <AppIcon name="check" :size="16" />
    </span>
  </div>
</template>
