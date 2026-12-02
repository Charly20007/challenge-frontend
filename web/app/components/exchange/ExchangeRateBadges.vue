<script setup lang="ts">
import { formatRate } from '~/utils/format'

defineProps<{ bid?: number; ask?: number; loading?: boolean }>()
</script>

<template>
  <div class="grid grid-cols-2 gap-3">
    <div class="rounded-2xl bg-ink-50 px-4 py-3 text-center">
      <p class="text-xs font-semibold text-ink-500">Compra</p>
      <p v-if="loading || !bid" class="mx-auto mt-1 h-6 w-16 animate-pulse rounded bg-ink-100" />
      <p v-else class="mt-0.5 text-lg font-extrabold tabular-nums">{{ formatRate(bid) }}</p>
    </div>
    <div class="rounded-2xl bg-ink-50 px-4 py-3 text-center">
      <p class="text-xs font-semibold text-ink-500">Venta</p>
      <p v-if="loading || !ask" class="mx-auto mt-1 h-6 w-16 animate-pulse rounded bg-ink-100" />
      <p v-else class="mt-0.5 text-lg font-extrabold tabular-nums">{{ formatRate(ask) }}</p>
    </div>
  </div>
</template>
