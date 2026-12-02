<script setup lang="ts">
import type { Currency } from '~/types/exchange'
import { CURRENCY_LABEL } from '~/utils/format'

/** Caja de monto del Figma: monto en fondo gris y moneda en bloque azul oscuro. */
defineProps<{
  label: string
  currency: Currency
  value: string
  readonly?: boolean
  loading?: boolean
  invalid?: boolean
}>()
const emit = defineEmits<{ input: [value: string]; currency: [] }>()
const id = useId()
</script>

<template>
  <div class="flex h-16 overflow-hidden rounded-md" :class="{ 'ring-1 ring-danger-600': invalid }">
    <div class="flex flex-1 flex-col justify-center bg-field px-4">
      <label :for="id" class="text-xs text-ink-700">{{ label }}</label>
      <input
        :id="id"
        :value="value"
        :readonly="readonly"
        inputmode="decimal"
        autocomplete="off"
        class="w-full min-w-0 bg-transparent text-lg font-bold tabular-nums outline-none"
        :class="loading ? 'text-ink-500' : 'text-ink-900'"
        :aria-invalid="invalid"
        :aria-live="readonly ? 'polite' : undefined"
        @input="emit('input', ($event.target as HTMLInputElement).value)"
      />
    </div>
    <button
      type="button"
      class="flex w-[32%] items-center justify-center gap-1.5 bg-ink-900 text-sm font-bold text-white hover:bg-ink-800"
      :aria-label="`Moneda: ${CURRENCY_LABEL[currency]}. Invertir monedas`"
      @click="emit('currency')"
    >
      {{ CURRENCY_LABEL[currency] }}
      <AppIcon name="chevron-down" :size="14" />
    </button>
  </div>
</template>
