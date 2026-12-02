<script setup lang="ts">
/** Modal centrado con cabecera azul oscuro (p. ej. "Cuentas Soles"). */
defineProps<{ open: boolean; title: string; subtitle?: string }>()
const emit = defineEmits<{ close: [] }>()
const titleId = useId()

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') emit('close')
}
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="open" class="fixed inset-0 z-50 flex items-center justify-center bg-ink-900/50 p-4" @click.self="emit('close')" @keydown="onKeydown">
        <div role="dialog" aria-modal="true" :aria-labelledby="titleId" class="modal-panel w-full max-w-sm overflow-hidden rounded-lg bg-white shadow-card">
          <header class="flex items-start justify-between bg-ink-900 px-4 py-3 text-white">
            <div>
              <h2 :id="titleId" class="text-sm font-bold">{{ title }}</h2>
              <p v-if="subtitle" class="text-[11px] text-ink-300">{{ subtitle }}</p>
            </div>
            <button type="button" class="rounded p-0.5 hover:bg-ink-800" aria-label="Cerrar" @click="emit('close')">
              <AppIcon name="close" :size="16" />
            </button>
          </header>
          <slot />
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
