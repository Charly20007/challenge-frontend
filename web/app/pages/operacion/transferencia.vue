<script setup lang="ts">
import { findKambistaAccount } from '~/data/kambistaAccounts'
import { formatMoney } from '~/utils/format'

definePageMeta({ middleware: 'operation-step', operationStep: 'transfer' })
useHead({ title: 'Transfiere a Kambista · Kambista' })

const operation = useOperationStore()
// Los datos están garantizados por el middleware; el fallback evita errores al salir del flujo
const quote = computed(() => operation.quote)
const target = computed(() =>
  findKambistaAccount(operation.details?.originBankId ?? '', quote.value?.originCurrency ?? 'PEN'),
)
const targetBank = computed(() => (target.value.interbank ? 'Interbank' : operation.originBank?.name))
</script>

<template>
  <div>
    <h1 class="text-2xl font-extrabold">Transfiere a Kambista</h1>
    <p class="mt-1 text-sm text-ink-500">
      Desde tu banca por internet de <strong class="text-ink-900">{{ operation.originBank?.name }}</strong>, transfiere el
      monto exacto a la siguiente cuenta.
    </p>

    <div v-if="quote" class="mt-8 rounded-2xl border border-mint-500/40 bg-mint-100 p-5 text-center">
      <p class="text-xs font-semibold text-ink-700">Monto a transferir</p>
      <p class="mt-1 text-3xl font-extrabold tabular-nums">{{ formatMoney(quote.amount, quote.originCurrency) }}</p>
    </div>

    <div class="mt-6 space-y-3">
      <div class="flex items-center justify-between rounded-xl bg-ink-50 px-4 py-3">
        <div>
          <p class="text-xs text-ink-500">Banco</p>
          <p class="font-bold">{{ targetBank }}</p>
        </div>
        <span class="rounded-full bg-white px-3 py-1 text-xs font-bold">
          Cuenta corriente {{ target.account.currency === 'PEN' ? 'soles' : 'dólares' }}
        </span>
      </div>
      <OperationCopyField label="Titular" :value="target.account.holder" />
      <OperationCopyField v-if="!target.interbank" label="Número de cuenta" :value="target.account.accountNumber" />
      <OperationCopyField label="CCI" :value="target.account.cci" />
    </div>

    <BaseAlert
      v-if="target.interbank"
      class="mt-6"
      variant="info"
      title="Transferencia interbancaria"
      message="No tenemos cuenta en tu banco. Usa el CCI para una transferencia interbancaria inmediata; tu banco podría cobrar una comisión."
    />
    <BaseAlert
      class="mt-4"
      variant="info"
      message="Guarda el número de operación y el voucher de tu transferencia: los necesitarás en el siguiente paso."
    />

    <div class="mt-10 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
      <BaseButton variant="ghost" to="/operacion">Atrás</BaseButton>
      <BaseButton to="/operacion/voucher">Ya realicé la transferencia</BaseButton>
    </div>
  </div>
</template>
