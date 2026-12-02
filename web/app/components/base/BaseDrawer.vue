<script setup lang="ts">
/** Panel lateral derecho (p. ej. "Agregar cuenta - Soles"). */
defineProps<{ open: boolean; title: string }>()
const emit = defineEmits<{ close: [] }>()
const titleId = useId()
</script>

<template>
  <Teleport to="body">
    <Transition name="drawer">
      <div v-if="open" class="fixed inset-0 z-50 flex justify-end bg-ink-900/50" @click.self="emit('close')" @keydown.esc="emit('close')">
        <aside
          role="dialog"
          aria-modal="true"
          :aria-labelledby="titleId"
          class="drawer-panel flex h-full w-full max-w-4xl flex-col overflow-y-auto bg-white shadow-card"
        >
          <header class="flex items-center justify-between border-b border-ink-100 px-6 py-4 sm:px-10">
            <h2 :id="titleId" class="text-base font-bold">{{ title }}</h2>
            <button type="button" class="rounded p-1 hover:bg-ink-50" aria-label="Cerrar" @click="emit('close')">
              <AppIcon name="close" :size="20" />
            </button>
          </header>
          <div class="flex-1 px-6 py-6 sm:px-10">
            <slot />
          </div>
        </aside>
      </div>
    </Transition>
  </Teleport>
</template>
