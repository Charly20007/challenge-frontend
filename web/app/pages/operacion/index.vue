<script setup lang="ts">
import { catalogService } from '~/services/catalog.service'
import { required } from '~/utils/validators'

definePageMeta({ middleware: 'operation-step', operationStep: 'details', backTo: '/' })
useHead({ title: 'Completa los datos de tu operación · Kambista' })

const operation = useOperationStore()
const bankOptions = catalogService.getBanks().map((b) => ({ value: b.id, label: b.name }))
const fundOptions = catalogService.getSourceFunds().map((s) => ({ value: s.id, label: s.name }))

const saved = operation.details
const { values, errors, isValid, touch, validate } = useForm(
  {
    originBankId: saved?.originBankId ?? '',
    destinationAccountId: saved?.destinationAccountId ?? '',
    sourceFundId: saved?.sourceFundId ?? '',
  },
  {
    originBankId: [required('Selecciona el banco desde el que transfieres')],
    destinationAccountId: [required('Selecciona la cuenta donde recibirás tu dinero')],
    sourceFundId: [required('Selecciona el origen de los fondos')],
  },
)

const showInfo = ref(true)
const showWarning = ref(true)

async function onSubmit() {
  if (!validate()) return
  operation.setDetails({ ...values })
  await navigateTo('/operacion/transferencia')
}
</script>

<template>
  <form v-if="operation.quote" class="mx-auto max-w-sm space-y-4" novalidate @submit.prevent="onSubmit">
    <h1 class="mb-6 text-center text-lg font-bold">Completa los datos de tu operación</h1>

    <OperationQuoteSummary :quote="operation.quote" />

    <Transition name="fade">
      <BaseAlert v-if="showInfo" variant="info" dismissible @dismiss="showInfo = false">
        Tiempo estimado de espera <strong>BCP, Interbank, BanBif y Pichincha:</strong> 15 minutos para el proceso de
        validación. <strong>Otros bancos:</strong> 1 día hábil.
      </BaseAlert>
    </Transition>

    <BaseSelect
      v-model="values.originBankId"
      label="¿Desde qué banco nos envías tu dinero?"
      :options="bankOptions"
      :error="errors.originBankId"
      @blur="touch('originBankId')"
    />

    <OperationAccountPicker
      v-model="values.destinationAccountId"
      :currency="operation.quote.destinationCurrency"
      :error="errors.destinationAccountId"
      @touch="touch('destinationAccountId')"
    />

    <Transition name="fade">
      <BaseAlert v-if="showWarning" variant="warning" dismissible @dismiss="showWarning = false">
        Recuerda que las cuentas deben estar <strong>a tu nombre</strong>. Kambista no transfiere a cuentas de terceros.
      </BaseAlert>
    </Transition>

    <BaseSelect
      v-model="values.sourceFundId"
      label="Origen de fondos"
      :options="fundOptions"
      :error="errors.sourceFundId"
      @blur="touch('sourceFundId')"
    />

    <div class="pt-4">
      <BaseButton type="submit" block :disabled="!isValid">Continuar</BaseButton>
    </div>
  </form>
</template>
