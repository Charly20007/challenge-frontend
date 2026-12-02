<script setup lang="ts">
import { onlyDigits } from '~/utils/format'
import { isDigits, minLength, required } from '~/utils/validators'

definePageMeta({ middleware: 'operation-step', operationStep: 'voucher' })
useHead({ title: 'Adjunta tu voucher · Kambista' })

const operation = useOperationStore()
const fileError = ref<string | null>(null)

const { values, errors, touch, validate } = useForm(
  { operationNumber: '', file: null as File | null },
  {
    operationNumber: [required('Ingresa el número de operación'), isDigits, minLength(4, 'Debe tener al menos 4 dígitos')],
    file: [required('Adjunta el voucher de tu transferencia')],
  },
)

watch(
  () => values.file,
  () => {
    fileError.value = null
    touch('file')
  },
)

async function onSubmit() {
  if (!validate() || !values.file) return
  const ok = await operation.submit({ operationNumber: values.operationNumber, file: values.file })
  if (ok) await navigateTo('/operacion/exito')
}
</script>

<template>
  <form novalidate @submit.prevent="onSubmit">
    <h1 class="text-2xl font-extrabold">Adjunta tu voucher</h1>
    <p class="mt-1 text-sm text-ink-500">Validaremos tu transferencia y te enviaremos el dinero a tu cuenta.</p>

    <div class="mt-8 space-y-5">
      <BaseInput
        v-model="values.operationNumber"
        label="Número de operación"
        inputmode="numeric"
        placeholder="Figura en tu constancia de transferencia"
        :maxlength="15"
        :formatter="(v: string) => onlyDigits(v, 15)"
        :error="errors.operationNumber"
        @update:model-value="touch('operationNumber')"
        @blur="touch('operationNumber')"
      />
      <OperationVoucherUpload
        v-model="values.file"
        :error="fileError ?? errors.file"
        @invalid="(message) => (fileError = message)"
      />
    </div>

    <Transition name="fade">
      <BaseAlert v-if="operation.error" class="mt-6" :title="operation.error.data.title" :message="operation.error.data.message" />
    </Transition>

    <div class="mt-10 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
      <BaseButton variant="ghost" to="/operacion/transferencia">Atrás</BaseButton>
      <BaseButton type="submit" :loading="operation.submitting">Enviar operación</BaseButton>
    </div>
  </form>
</template>
