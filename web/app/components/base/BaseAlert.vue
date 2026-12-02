<script setup lang="ts">
withDefaults(
  defineProps<{
    variant?: 'error' | 'info' | 'success'
    title?: string
    message: string
    dismissible?: boolean
  }>(),
  { variant: 'error', title: undefined, dismissible: false },
)
const emit = defineEmits<{ dismiss: [] }>()
</script>

<template>
  <div
    class="flex items-start gap-3 rounded-xl border p-4 text-sm"
    :class="{
      'border-danger-600/30 bg-danger-100 text-danger-600': variant === 'error',
      'border-ink-100 bg-ink-50 text-ink-700': variant === 'info',
      'border-mint-500/40 bg-mint-100 text-ink-800': variant === 'success',
    }"
    :role="variant === 'error' ? 'alert' : 'status'"
  >
    <div class="flex-1">
      <p v-if="title" class="font-bold">{{ title }}</p>
      <p :class="{ 'mt-0.5': title }">{{ message }}</p>
    </div>
    <button
      v-if="dismissible"
      type="button"
      class="-m-1 rounded p-1 opacity-70 hover:opacity-100"
      aria-label="Cerrar"
      @click="emit('dismiss')"
    >
      <svg class="size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
        <path
          d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z"
        />
      </svg>
    </button>
  </div>
</template>
