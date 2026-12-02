<script setup lang="ts">
import { findKambistaAccount } from '~/data/kambistaAccounts'
import { catalogService } from '~/services/catalog.service'
import { quoteExpiresAt } from '~/stores/operation'
import { formatMoney } from '~/utils/format'

definePageMeta({ middleware: 'operation-step', operationStep: 'transfer', backTo: '/operacion' })
useHead({ title: 'Transfiere a Kambista · Kambista' })

const operation = useOperationStore()
const quote = computed(() => operation.quote)
// Los datos están garantizados por el middleware; el fallback evita errores al salir del flujo
const target = computed(() => findKambistaAccount(operation.details?.originBankId ?? '', quote.value?.originCurrency ?? 'PEN'))
const bank = computed(() => catalogService.findBank(target.value.account.bankId))
</script>

<template>
  <div v-if="quote" class="mx-auto max-w-sm">
    <p class="mb-5 text-center text-xs">
      El tipo de cambio podría actualizarse a las <strong class="text-base">{{ quoteExpiresAt(operation.startedAt) }}</strong>
    </p>

    <section class="rounded-lg bg-white px-6 py-6 text-center shadow-card">
      <IllustrationBadge icon="wallet" class="mx-auto" />
      <h1 class="mt-4 text-lg font-bold">Transfiere a Kambista</h1>
      <p class="mt-2 text-sm">
        Transfiere desde tu app bancaria y guarda el <strong class="underline">número o código de operación</strong> para el
        siguiente paso.
      </p>

      <dl class="mt-5 divide-y divide-ink-100 rounded-md border border-ink-200 px-4 py-1 text-left">
        <OperationCopyField label="Banco" :value="bank?.name ?? ''" :copyable="false" />
        <OperationCopyField label="Monto" :value="formatMoney(quote.amount, quote.originCurrency)" />
        <OperationCopyField v-if="target.interbank" label="CCI" :value="target.account.cci" />
        <OperationCopyField v-else label="Número de cuenta" :value="target.account.accountNumber" />
        <OperationCopyField label="RUC" :value="target.account.ruc" />
        <OperationCopyField label="Titular de la cuenta" :value="target.account.holder" :copyable="false" />
        <OperationCopyField label="Tipo de cuenta" :value="target.account.accountType" :copyable="false" />
      </dl>

      <BaseAlert
        v-if="target.interbank"
        class="mt-4 text-left"
        variant="info"
        message="No tenemos cuenta en tu banco. Usa el CCI para una transferencia interbancaria inmediata; tu banco podría cobrar una comisión."
      />
    </section>

    <BaseButton to="/operacion/constancia" block class="mt-6">Ya hice mi transferencia</BaseButton>
  </div>
</template>
