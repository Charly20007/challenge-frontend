<script setup lang="ts">
import type { Currency } from '~/types/exchange'
import { CURRENCY_LABEL, CURRENCY_SYMBOL } from '~/utils/format'

defineProps<{
  label: string
  currency: Currency
  value: string
  readonly?: boolean
  loading?: boolean
  invalid?: boolean
}>()
const emit = defineEmits<{ input: [value: string] }>()
const id = useId()
</script>

<template>
  <div
    class="flex overflow-hidden rounded-2xl border transition focus-within:ring-4"
    :class="invalid ? 'border-danger-600 focus-within:ring-danger-100' : 'border-ink-100 focus-within:border-mint-500 focus-within:ring-mint-100'"
  >
    <div class="flex-1 px-4 py-3">
      <label :for="id" class="block text-xs font-semibold text-ink-500">{{ label }}</label>
      <div class="mt-1 flex items-center gap-1 text-2xl font-extrabold">
        <span class="text-ink-300">{{ CURRENCY_SYMBOL[currency] }}</span>
        <input
          :id="id"
          :value="value"
          :readonly="readonly"
          inputmode="decimal"
          autocomplete="off"
          class="w-full min-w-0 bg-transparent tabular-nums outline-none"
          :class="{ 'animate-pulse text-ink-500': loading }"
          :aria-invalid="invalid"
          :aria-live="readonly ? 'polite' : undefined"
          @input="emit('input', ($event.target as HTMLInputElement).value)"
        />
      </div>
    </div>
    <div class="flex w-24 items-center sm:w-28 justify-center bg-ink-900 text-sm font-bold text-white">
      {{ CURRENCY_LABEL[currency] }}
    </div>
  </div>
</template>
