<script setup lang="ts">
const props = defineProps<{ label: string; value: string }>()
const copied = ref(false)

async function copy() {
  try {
    await navigator.clipboard.writeText(props.value.replace(/-/g, ''))
    copied.value = true
    setTimeout(() => (copied.value = false), 1500)
  } catch {
    copied.value = false
  }
}
</script>

<template>
  <div class="flex items-center justify-between gap-4 rounded-xl bg-ink-50 px-4 py-3">
    <div class="min-w-0">
      <p class="text-xs text-ink-500">{{ label }}</p>
      <p class="truncate font-bold tabular-nums">{{ value }}</p>
    </div>
    <button
      type="button"
      class="shrink-0 rounded-lg px-3 py-1.5 text-xs font-bold transition"
      :class="copied ? 'bg-mint-500 text-ink-900' : 'bg-white text-ink-700 hover:bg-ink-100'"
      :aria-label="`Copiar ${label}`"
      @click="copy"
    >
      {{ copied ? '¡Copiado!' : 'Copiar' }}
    </button>
  </div>
</template>
