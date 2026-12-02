<script setup lang="ts">
import { catalogService } from '~/services/catalog.service'
import type { DestinationAccount } from '~/types/operation'
import { CURRENCY_LABEL } from '~/utils/format'
import { isDigits, minLength, required } from '~/utils/validators'

definePageMeta({ middleware: 'operation-step', operationStep: 'details' })
useHead({ title: 'Datos de la operación · Kambista' })

const operation = useOperationStore()
const banks = catalogService.getBanks()
const sourceFunds = catalogService.getSourceFunds()

const saved = operation.details
const { values, errors, touch, validate } = useForm(
  {
    originBankId: saved?.originBankId ?? '',
    sourceFundId: saved?.sourceFundId ?? '',
    bankId: saved?.destinationAccount.bankId ?? '',
    accountType: saved?.destinationAccount.accountType ?? ('SAVINGS' as DestinationAccount['accountType']),
    accountNumber: saved?.destinationAccount.accountNumber ?? '',
  },
  {
    originBankId: [required('Selecciona el banco desde el que transfieres')],
    sourceFundId: [required('Selecciona el origen de los fondos')],
    bankId: [required('Selecciona el banco de destino')],
    accountType: [required()],
    accountNumber: [required('Ingresa el número de cuenta'), isDigits, minLength(10, 'El número de cuenta debe tener al menos 10 dígitos')],
  },
)

// El formulario de cuenta trabaja con un objeto DestinationAccount
const account = computed<DestinationAccount>({
  get: () => ({ bankId: values.bankId, accountType: values.accountType, accountNumber: values.accountNumber }),
  set: (value) => Object.assign(values, value),
})
const accountErrors = computed(() => ({
  bankId: errors.value.bankId,
  accountType: errors.value.accountType,
  accountNumber: errors.value.accountNumber,
}))

const originCurrencyLabel = computed(() => CURRENCY_LABEL[operation.quote!.originCurrency].toLowerCase())
const destinationCurrencyLabel = computed(() => CURRENCY_LABEL[operation.quote!.destinationCurrency].toLowerCase())

async function onSubmit() {
  if (!validate()) return
  operation.setDetails({
    originBankId: values.originBankId,
    sourceFundId: values.sourceFundId,
    destinationAccount: account.value,
  })
  await navigateTo('/operacion/transferencia')
}
</script>

<template>
  <form novalidate @submit.prevent="onSubmit">
    <h1 class="text-2xl font-extrabold">Completa los datos de tu operación</h1>
    <p class="mt-1 text-sm text-ink-500">Elige tus bancos y la cuenta donde recibirás tu dinero.</p>

    <fieldset class="mt-8 space-y-5">
      <legend class="text-base font-extrabold">¿Desde qué banco nos envías tus {{ originCurrencyLabel }}?</legend>
      <BaseSelect
        v-model="values.originBankId"
        label="Banco de origen"
        placeholder="Selecciona tu banco"
        :options="banks.map((b) => ({ value: b.id, label: b.name }))"
        :error="errors.originBankId"
        @blur="touch('originBankId')"
      />
      <BaseSelect
        v-model="values.sourceFundId"
        label="Origen de los fondos"
        placeholder="Selecciona el origen"
        :options="sourceFunds.map((s) => ({ value: s.id, label: s.name }))"
        :error="errors.sourceFundId"
        @blur="touch('sourceFundId')"
      />
    </fieldset>

    <hr class="my-8 border-ink-100" />

    <OperationBankAccountForm
      v-model="account"
      :banks="banks"
      :currency-label="destinationCurrencyLabel"
      :errors="accountErrors"
      @touch="touch"
    />

    <div class="mt-10 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
      <BaseButton variant="ghost" to="/">Volver a cotizar</BaseButton>
      <BaseButton type="submit">Continuar</BaseButton>
    </div>
  </form>
</template>
