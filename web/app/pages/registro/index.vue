<script setup lang="ts">
import { isEmail, isPassword, required } from '~/utils/validators'

definePageMeta({ layout: 'auth', middleware: 'guest' })
useHead({ title: 'Crea tu cuenta · Kambista' })

const auth = useAuthStore()
onMounted(auth.clearError)

const { values, errors, isValid, touch, validate } = useForm(
  { email: auth.pendingCredentials?.email ?? '', password: '', confirmPassword: '' },
  {
    email: [required('Ingresa tu correo'), isEmail],
    password: [required('Crea una contraseña'), isPassword],
    confirmPassword: [
      required('Confirma tu contraseña'),
      (value: string): string | null => (value === values.password ? null : 'Las contraseñas no coinciden'),
    ],
  },
)

const emailApiError = computed(() => (auth.error?.data.name === 'DUPLICATE_EMAIL' ? auth.error.data.message : null))

watch(
  () => values.email,
  () => {
    if (auth.error) auth.clearError()
  },
)

async function onSubmit() {
  if (!validate()) return
  const ok = await auth.startRegistration({ email: values.email, password: values.password })
  if (ok) await navigateTo('/registro/datos')
}
</script>

<template>
  <div>
    <h1 class="text-2xl font-bold">Crea tu cuenta</h1>
    <p class="mt-1 text-sm text-ink-700">Regístrate para empezar a cambiar al mejor precio.</p>

    <form class="mt-6 space-y-4" novalidate @submit.prevent="onSubmit">
      <BaseInput
        v-model="values.email"
        label="Correo electrónico"
        type="email"
        inputmode="email"
        autocomplete="email"
        placeholder="Escribe tu correo"
        :error="emailApiError ?? errors.email"
        @blur="touch('email')"
        @update:model-value="touch('email')"
      />
      <BaseInput
        v-model="values.password"
        label="Contraseña"
        type="password"
        autocomplete="new-password"
        placeholder="Mínimo 8 caracteres con letras y números"
        :error="errors.password"
        @blur="touch('password')"
        @update:model-value="touch('password')"
      />
      <BaseInput
        v-model="values.confirmPassword"
        label="Confirma tu contraseña"
        type="password"
        autocomplete="new-password"
        placeholder="Vuelve a escribir tu contraseña"
        :error="errors.confirmPassword"
        @blur="touch('confirmPassword')"
        @update:model-value="touch('confirmPassword')"
      />

      <div class="pt-4">
        <BaseButton type="submit" block :loading="auth.loading" :disabled="!isValid">Continuar</BaseButton>
      </div>
    </form>

    <p class="mt-6 text-center text-xs text-ink-700">
      ¿Ya tienes cuenta?
      <NuxtLink to="/login" class="text-ink-900 underline">Inicia sesión</NuxtLink>
    </p>
  </div>
</template>
