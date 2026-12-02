<script setup lang="ts">
import type { DocumentType } from '~/types/auth'
import { onlyDigits } from '~/utils/format'
import {
  DOCUMENT_RULES,
  isAdult,
  isDocument,
  isEmail,
  isName,
  isPassword,
  isPhone,
  required,
} from '~/utils/validators'

definePageMeta({ layout: 'auth', middleware: 'guest' })
useHead({ title: 'Crea tu cuenta · Kambista' })

const auth = useAuthStore()
onMounted(auth.clearError)

const DOCUMENT_OPTIONS: { value: DocumentType; label: string }[] = [
  { value: 'DNI', label: 'DNI' },
  { value: 'CE', label: 'Carné de extranjería' },
  { value: 'PASAPORTE', label: 'Pasaporte' },
]

const { values, errors, touch, validate } = useForm(
  {
    firstName: '',
    lastName: '',
    documentType: 'DNI' as DocumentType,
    documentNumber: '',
    birthDate: '',
    phone: '',
    email: '',
    password: '',
    acceptTerms: false,
  },
  {
    firstName: [required('Ingresa tus nombres'), isName],
    lastName: [required('Ingresa tus apellidos'), isName],
    documentType: [required()],
    documentNumber: [required('Ingresa tu número de documento'), isDocument((): DocumentType => values.documentType)],
    birthDate: [required('Ingresa tu fecha de nacimiento'), isAdult()],
    phone: [required('Ingresa tu celular'), isPhone],
    email: [required('Ingresa tu correo'), isEmail],
    password: [required('Crea una contraseña'), isPassword],
    acceptTerms: [required('Debes aceptar los términos y condiciones')],
  },
)

const documentRule = computed(() => DOCUMENT_RULES[values.documentType])
const documentFormatter = computed(() =>
  values.documentType === 'PASAPORTE'
    ? (v: string) => v.replace(/[^a-zA-Z0-9]/g, '').toUpperCase().slice(0, 15)
    : (v: string) => onlyDigits(v, documentRule.value.maxLength),
)
const maxBirthDate = new Date().toISOString().slice(0, 10)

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
  email: auth.error?.data.name === 'DUPLICATE_EMAIL' ? auth.error.data.message : null,
}))

// Al corregir el campo con error de API, se limpia el error
watch(
  () => [values.documentNumber, values.phone, values.email],
  () => {
    if (auth.error) auth.clearError()
  },
)

async function onSubmit() {
  if (!validate()) return
  const { acceptTerms: _acceptTerms, ...payload } = values
  const ok = await auth.register(payload)
  if (ok) await navigateTo('/registro/exito')
}
</script>

<template>
  <div>
    <p class="text-xs font-bold tracking-widest text-mint-600 uppercase">Paso 1 de 2</p>
    <h1 class="mt-2 text-3xl font-extrabold">Completa tus datos personales</h1>
    <p class="mt-2 text-sm text-ink-500">Los necesitamos para validar tu identidad y registrar tus operaciones.</p>

    <form class="mt-8 grid gap-5 sm:grid-cols-2" novalidate @submit.prevent="onSubmit">
      <BaseInput
        v-model="values.firstName"
        label="Nombres"
        autocomplete="given-name"
        placeholder="Ej. María José"
        :error="errors.firstName"
        @update:model-value="touch('firstName')"
        @blur="touch('firstName')"
      />
      <BaseInput
        v-model="values.lastName"
        label="Apellidos"
        autocomplete="family-name"
        placeholder="Ej. Pérez Gómez"
        :error="errors.lastName"
        @update:model-value="touch('lastName')"
        @blur="touch('lastName')"
      />
      <BaseSelect v-model="values.documentType" label="Tipo de documento" :options="DOCUMENT_OPTIONS" />
      <BaseInput
        v-model="values.documentNumber"
        label="Número de documento"
        :inputmode="values.documentType === 'PASAPORTE' ? 'text' : 'numeric'"
        :maxlength="documentRule.maxLength"
        :formatter="documentFormatter"
        :placeholder="values.documentType === 'DNI' ? '8 dígitos' : values.documentType === 'CE' ? '9 dígitos' : '8 a 15 caracteres'"
        :error="fieldApiErrors.documentNumber ?? errors.documentNumber"
        @update:model-value="touch('documentNumber')"
        @blur="touch('documentNumber')"
      />
      <BaseInput
        v-model="values.birthDate"
        label="Fecha de nacimiento"
        type="date"
        autocomplete="bday"
        :error="errors.birthDate"
        @update:model-value="touch('birthDate')"
        @blur="touch('birthDate')"
      />
      <BaseInput
        v-model="values.phone"
        label="Celular"
        type="tel"
        inputmode="numeric"
        autocomplete="tel-national"
        placeholder="9 dígitos"
        :maxlength="9"
        :formatter="(v: string) => onlyDigits(v, 9)"
        :error="fieldApiErrors.phone ?? errors.phone"
        @update:model-value="touch('phone')"
        @blur="touch('phone')"
      />
      <BaseInput
        v-model="values.email"
        class="sm:col-span-2"
        label="Correo electrónico"
        type="email"
        inputmode="email"
        autocomplete="email"
        placeholder="tucorreo@ejemplo.com"
        :error="fieldApiErrors.email ?? errors.email"
        @update:model-value="touch('email')"
        @blur="touch('email')"
      />
      <BaseInput
        v-model="values.password"
        class="sm:col-span-2"
        label="Contraseña"
        type="password"
        autocomplete="new-password"
        placeholder="Mínimo 8 caracteres con letras y números"
        :error="errors.password"
        @update:model-value="touch('password')"
        @blur="touch('password')"
      />

      <div class="sm:col-span-2">
        <label class="flex cursor-pointer items-start gap-3 text-sm text-ink-700">
          <input
            v-model="values.acceptTerms"
            type="checkbox"
            class="mt-0.5 size-4 accent-mint-600"
            @change="touch('acceptTerms')"
          />
          <span>Acepto los términos y condiciones y la política de privacidad.</span>
        </label>
        <BaseFieldError id="terms-error" :message="errors.acceptTerms" />
      </div>

      <Transition name="fade">
        <BaseAlert
          v-if="auth.error"
          class="sm:col-span-2"
          :title="auth.error.data.title"
          :message="auth.error.data.message"
          dismissible
          @dismiss="auth.clearError"
        />
      </Transition>

      <BaseButton type="submit" class="sm:col-span-2" block :loading="auth.loading">Crear cuenta</BaseButton>
    </form>

    <p class="mt-6 text-center text-sm text-ink-500">
      ¿Ya tienes cuenta?
      <NuxtLink to="/login" class="font-bold text-ink-900 underline decoration-mint-500 decoration-2 underline-offset-4">
        Inicia sesión
      </NuxtLink>
    </p>
  </div>
</template>
