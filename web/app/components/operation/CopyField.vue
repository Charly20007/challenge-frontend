<script setup lang="ts">
/** Fila "dato: valor" de la cuenta de Kambista, con botón para copiar. */
const props = withDefaults(defineProps<{ label: string; value: string; copyable?: boolean }>(), { copyable: true })
const copied = ref(false)

async function copy() {
  try {
    await navigator.clipboard.writeText(props.value.replace(/[^\d.A-Za-z]/g, ''))
    copied.value = true
    setTimeout(() => (copied.value = false), 1500)
  } catch {
    copied.value = false
  }
}
</script>

<template>
  <div class="flex items-center justify-between gap-4 py-2 text-xs">
    <dt class="text-ink-700">{{ label }}</dt>
    <dd class="flex items-center gap-1.5 font-bold tabular-nums">
      {{ value }}
      <button
        v-if="copyable"
        type="button"
        class="rounded p-0.5 transition"
        :class="copied ? 'text-mint-600' : 'text-ink-400 hover:text-ink-900'"
        :aria-label="copied ? `${label} copiado` : `Copiar ${label}`"
        @click="copy"
      >
        <AppIcon :name="copied ? 'check' : 'copy'" :size="14" />
      </button>
    </dd>
  </div>
</template>
