<script setup lang="ts">
import type { Quote } from '~/types/exchange'
import { formatMoney, formatRate } from '~/utils/format'

/** Resumen de la cotización: envías, recibes, cupón y tipo de cambio. */
const props = defineProps<{ quote: Quote }>()
const improved = computed(() => !!props.quote.couponCode && props.quote.baseRate !== props.quote.rate)
</script>

<template>
  <dl class="rounded-md bg-white px-4 py-3 text-xs shadow-card">
    <div class="flex justify-between py-1">
      <dt>Tú envías</dt>
      <dd class="font-bold tabular-nums">{{ formatMoney(quote.amount, quote.originCurrency) }}</dd>
    </div>
    <div class="flex justify-between py-1">
      <dt>Tú recibes</dt>
      <dd class="font-bold tabular-nums">{{ formatMoney(quote.exchange, quote.destinationCurrency) }}</dd>
    </div>
    <div v-if="quote.couponCode" class="flex justify-between py-1">
      <dt>Cupón aplicado</dt>
      <dd class="font-bold">{{ quote.couponCode }}</dd>
    </div>
    <div class="mt-1 flex justify-between border-t border-ink-900 pt-2">
      <dt class="font-bold">Tipo de cambio utilizado</dt>
      <dd class="font-bold tabular-nums">
        <span v-if="improved" class="mr-1 font-normal text-danger-600 line-through">{{ formatRate(quote.baseRate) }}</span>
        {{ formatRate(quote.rate) }}
      </dd>
    </div>
  </dl>
</template>
