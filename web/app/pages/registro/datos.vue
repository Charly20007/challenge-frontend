<script setup lang="ts">
import type { DocumentType } from '~/types/auth'
import { maskDate, onlyDigits } from '~/utils/format'
import { DOCUMENT_RULES, isAdult, isDocument, isFullName, isName, isPhone, required } from '~/utils/validators'

definePageMeta({ layout: 'onboarding', middleware: 'registration', backTo: '/registro' })
useHead({ title: 'Completa tus datos · Kambista' })

const auth = useAuthStore()

const DOCUMENT_OPTIONS: { value: DocumentType; label: string }[] = [
  { value: 'DNI', label: 'DNI' },
  { value: 'CE', label: 'CE' },
  { value: 'PASAPORTE', label: 'Pasaporte' },
]

const { values, errors, isValid, touch, validate } = useForm(
  {
    fullName: '',
    documentType: '' as DocumentType | '',
    documentNumber: '',
    phone: '',
    birthDate: '',
    acceptTerms: false,
    acceptDataPolicy: false,
  },
  {
    fullName: [required('Ingresa tus nombres y apellidos'), isName, isFullName],
    documentType: [required('Selecciona el tipo de documento')],
    documentNumber: [
      required('Ingresa tu número de documento'),
      (value: string): string | null =>
        values.documentType ? isDocument((): DocumentType => values.documentType as DocumentType)(value) : null,
    ],
    phone: [required('Ingresa tu celular'), isPhone],
    birthDate: [required('Ingresa tu fecha de nacimiento'), isAdult()],
    acceptTerms: [required('Debes aceptar los términos y condiciones')],
    acceptDataPolicy: [required('Debes aceptar la política de tratamiento de datos')],
  },
)

const documentRule = computed(() => (values.documentType ? DOCUMENT_RULES[values.documentType] : undefined))
const documentFormatter = computed(() =>
  values.documentType === 'PASAPORTE'
    ? (v: string) => v.replace(/[^a-zA-Z0-9]/g, '').toUpperCase().slice(0, 15)
    : (v: string) => onlyDigits(v, documentRule.value?.maxLength ?? 9),
)

// Si cambia el tipo de documento, el número anterior ya no aplica
watch(
  () => values.documentType,
  () => {
    values.documentNumber = ''
  },
)

// Errores de la API que corresponden a un campo concreto del formulario
const fieldApiErrors = computed(() => ({
  documentNumber: auth.error?.data.name === 'DUPLICATE_DNI' ? auth.error.data.message : null,
  phone: auth.error?.data.name === 'INVALID_PHONE' ? auth.error.data.message : null,
}))

watch(
  () => [values.documentNumber, values.phone],
  () => {
    if (auth.error) auth.clearError()
  },
)

async function onSubmit() {
  if (!validate() || !values.documentType) return
  const ok = await auth.completeRegistration({
    fullName: values.fullName,
    documentType: values.documentType,
    documentNumber: values.documentNumber,
    phone: values.phone,
    birthDate: values.birthDate,
  })
  if (ok) await navigateTo('/registro/exito')
}
</script>

<template>
  <section class="mx-auto max-w-md rounded-lg bg-white px-6 py-8 shadow-card sm:px-10">
    <h1 class="text-center text-lg font-bold">Completa tus datos</h1>

    <form class="mt-6 space-y-4" novalidate @submit.prevent="onSubmit">
      <BaseInput
        v-model="values.fullName"
        label="Nombres completos"
        autocomplete="name"
        placeholder="Escribe tus nombres y apellidos"
        :error="errors.fullName"
        @update:model-value="touch('fullName')"
        @blur="touch('fullName')"
      />

      <fieldset>
        <legend class="mb-1.5 text-xs text-ink-700">Documento</legend>
        <div class="grid grid-cols-[2fr_3fr] gap-2">
          <BaseSelect
            v-model="values.documentType"
            aria-label="Tipo de documento"
            placeholder="Tipo"
            :options="DOCUMENT_OPTIONS"
            :error="errors.documentType"
            @blur="touch('documentType')"
          />
          <BaseInput
            v-model="values.documentNumber"
            aria-label="Número de documento"
            :inputmode="values.documentType === 'PASAPORTE' ? 'text' : 'numeric'"
            :disabled="!values.documentType"
            :formatter="documentFormatter"
            placeholder="N° de documento"
            :error="fieldApiErrors.documentNumber ?? errors.documentNumber"
            @update:model-value="touch('documentNumber')"
            @blur="touch('documentNumber')"
          />
        </div>
      </fieldset>

      <BaseAlert
        variant="info"
        message="Tu documento de identidad debe coincidir con tus datos para evitar inconvenientes al momento de hacer una primera operación"
      />

      <BaseInput
        v-model="values.phone"
        label="Celular"
        type="tel"
        inputmode="numeric"
        autocomplete="tel-national"
        placeholder="N° de celular"
        :formatter="(v: string) => onlyDigits(v, 9)"
        :error="fieldApiErrors.phone ?? errors.phone"
        @update:model-value="touch('phone')"
        @blur="touch('phone')"
      />
      <BaseInput
        v-model="values.birthDate"
        label="Fecha de nacimiento"
        inputmode="numeric"
        autocomplete="bday"
        placeholder="dd/mm/aaaa"
        :formatter="maskDate"
        :error="errors.birthDate"
        @update:model-value="touch('birthDate')"
        @blur="touch('birthDate')"
      />

      <div class="space-y-2 pt-1">
        <BaseCheckbox v-model="values.acceptTerms" :error="errors.acceptTerms" @update:model-value="touch('acceptTerms')">
          He leído y acepto los <strong class="text-ink-900 underline">Términos y condiciones</strong>
        </BaseCheckbox>
        <BaseCheckbox v-model="values.acceptDataPolicy" :error="errors.acceptDataPolicy" @update:model-value="touch('acceptDataPolicy')">
          Acepto de manera expresa e informada la
          <strong class="text-ink-900 underline">Política de Tratamiento de datos personales de Kambista</strong>
        </BaseCheckbox>
      </div>

      <Transition name="fade">
        <BaseAlert
          v-if="auth.error"
          :title="auth.error.data.title"
          :message="auth.error.data.message"
          dismissible
          @dismiss="auth.clearError"
        />
      </Transition>

      <BaseButton type="submit" block :loading="auth.loading" :disabled="!isValid" class="mt-2">Continuar</BaseButton>
    </form>
  </section>
</template>
