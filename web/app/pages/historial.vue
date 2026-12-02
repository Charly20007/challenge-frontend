<script setup lang="ts">
import { formatDateTime, formatMoney } from '~/utils/format'

definePageMeta({ middleware: 'auth', title: 'Historial de operaciones' })
useHead({ title: 'Historial de operaciones · Kambista' })

const operation = useOperationStore()
</script>

<template>
  <div class="mx-auto max-w-3xl">
    <div v-if="operation.history.length === 0" class="flex flex-col items-center py-20 text-center">
      <IllustrationBadge icon="document" />
      <p class="mt-5 font-bold">Aún no tienes operaciones</p>
      <p class="mt-1 text-sm text-ink-500">Cuando realices un cambio lo verás aquí.</p>
      <BaseButton to="/" class="mt-6">Cotizar ahora</BaseButton>
    </div>
    <div v-else class="overflow-x-auto rounded-lg bg-white shadow-card">
      <table class="w-full text-left text-sm">
        <thead class="border-b border-ink-100 text-xs text-ink-500">
          <tr>
            <th class="px-5 py-3 font-medium">Código</th>
            <th class="px-5 py-3 font-medium">Fecha</th>
            <th class="px-5 py-3 font-medium">Envías</th>
            <th class="px-5 py-3 font-medium">Recibes</th>
            <th class="px-5 py-3 font-medium">Estado</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in operation.history" :key="item.id" class="border-b border-ink-100 last:border-0">
            <td class="px-5 py-3 font-semibold">{{ item.id }}</td>
            <td class="px-5 py-3">{{ formatDateTime(item.createdAt) }}</td>
            <td class="px-5 py-3">{{ formatMoney(item.quote.amount, item.quote.originCurrency) }}</td>
            <td class="px-5 py-3">{{ formatMoney(item.quote.exchange, item.quote.destinationCurrency) }}</td>
            <td class="px-5 py-3">
              <span class="rounded bg-warn-100 px-2 py-0.5 text-xs font-semibold text-warn-700">En validación</span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
