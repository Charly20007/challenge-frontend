<script setup lang="ts">
import type { Quote } from '~/types/exchange'
import { formatMoney, formatRate } from '~/utils/format'

defineProps<{ quote: Quote }>()
</script>

<template>
  <div class="rounded-3xl bg-ink-900 p-6 text-white">
    <p class="text-xs font-bold tracking-widest text-mint-500 uppercase">Tu cotización</p>
    <dl class="mt-4 space-y-4">
      <div>
        <dt class="text-xs text-ink-300">Envías</dt>
        <dd class="text-2xl font-extrabold tabular-nums">{{ formatMoney(quote.amount, quote.originCurrency) }}</dd>
      </div>
      <div>
        <dt class="text-xs text-ink-300">Recibes</dt>
        <dd class="text-2xl font-extrabold text-mint-500 tabular-nums">
          {{ formatMoney(quote.exchange, quote.destinationCurrency) }}
        </dd>
      </div>
      <div class="border-t border-ink-700 pt-4 text-sm">
        <dt class="inline text-ink-300">Tipo de cambio:</dt>
        <dd class="inline font-bold">{{ formatRate(quote.rate) }}</dd>
      </div>
    </dl>
  </div>
</template>
