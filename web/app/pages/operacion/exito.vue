<script setup lang="ts">
import { ACCOUNT_TYPES } from '~/services/catalog.service'
import { formatDateTime, formatMoney, formatRate } from '~/utils/format'

definePageMeta({ middleware: 'operation-step', operationStep: 'success' })
useHead({ title: 'Operación creada · Kambista' })

const operation = useOperationStore()
const created = computed(() => operation.operation)
const rows = computed(() => {
  const op = created.value
  if (!op) return []
  const accountType = ACCOUNT_TYPES.find((t) => t.value === op.destinationAccount.accountType)?.label
  return [
  { label: 'Código de operación', value: op.id },
  { label: 'Fecha', value: formatDateTime(op.createdAt) },
  { label: 'Envías', value: formatMoney(op.quote.amount, op.quote.originCurrency) },
  { label: 'Recibes', value: formatMoney(op.quote.exchange, op.quote.destinationCurrency) },
  { label: 'Tipo de cambio', value: formatRate(op.quote.rate) },
  { label: 'Banco de origen', value: op.originBank.name },
  { label: 'Origen de fondos', value: op.sourceFund.name },
  {
    label: 'Cuenta de destino',
    value: `${op.destinationBank.alias} · ${accountType} · ${op.destinationAccount.accountNumber}`,
  },
  { label: 'N.º de operación', value: op.operationNumber },
  { label: 'Voucher', value: op.voucherName },
  ]
})

async function newOperation() {
  await navigateTo('/')
  operation.reset()
}
</script>

<template>
  <div>
    <div class="text-center">
      <div class="mx-auto grid size-20 animate-[pop_0.45s_ease-out] place-items-center rounded-full bg-mint-100">
        <svg class="size-10 text-mint-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      </div>
      <h1 class="mt-5 text-2xl font-extrabold">¡Operación creada!</h1>
      <p class="mx-auto mt-2 max-w-md text-sm text-ink-500">
        Estamos validando tu transferencia. Recibirás tu dinero en tu cuenta en los próximos minutos.
      </p>
      <span class="mt-4 inline-flex rounded-full bg-warning-500/15 px-3 py-1 text-xs font-bold text-warning-500">
        En validación
      </span>
    </div>

    <dl class="mt-8 divide-y divide-ink-100 rounded-2xl border border-ink-100" data-testid="operation-summary">
      <div v-for="row in rows" :key="row.label" class="flex justify-between gap-4 px-5 py-3 text-sm">
        <dt class="text-ink-500">{{ row.label }}</dt>
        <dd class="text-right font-semibold break-all">{{ row.value }}</dd>
      </div>
    </dl>

    <div class="mt-8 flex justify-center">
      <BaseButton @click="newOperation">Realizar otra operación</BaseButton>
    </div>
  </div>
</template>
