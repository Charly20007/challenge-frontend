<script setup lang="ts">
import { DEMO_USER } from '~/services/auth.service'
import { isEmail, required } from '~/utils/validators'

definePageMeta({ layout: 'auth', middleware: 'guest' })
useHead({ title: 'Inicia sesión · Kambista' })

const auth = useAuthStore()
const route = useRoute()
onMounted(auth.clearError)

const { values, errors, isValid, touch, validate } = useForm(
  { email: '', password: '' },
  {
    email: [required('Ingresa tu correo'), isEmail],
    password: [required('Ingresa tu contraseña')],
  },
)

const forgotOpen = ref(false)

async function onSubmit() {
  if (!validate()) return
  const ok = await auth.login({ email: values.email, password: values.password })
  if (ok) {
    const redirect = typeof route.query.redirect === 'string' && route.query.redirect.startsWith('/') ? route.query.redirect : '/'
    await navigateTo(redirect)
  }
}

function fillDemo() {
  values.email = DEMO_USER.email
  values.password = DEMO_USER.password
}
</script>

<template>
  <div>
    <h1 class="text-2xl font-bold">Inicia sesión</h1>

    <form class="mt-6 space-y-4" novalidate @submit.prevent="onSubmit">
      <BaseInput
        v-model="values.email"
        label="Correo electrónico"
        type="email"
        inputmode="email"
        autocomplete="email"
        placeholder="Escribe tu correo"
        :error="errors.email"
        @blur="touch('email')"
        @update:model-value="touch('email')"
      />
      <BaseInput
        v-model="values.password"
        label="Contraseña"
        type="password"
        autocomplete="current-password"
        placeholder="Escribe tu contraseña"
        :error="errors.password"
        @blur="touch('password')"
      />
      <p class="text-center">
        <button type="button" class="text-[11px] text-ink-700 underline" @click="forgotOpen = true">¿Olvidaste tu contraseña?</button>
      </p>

      <Transition name="fade">
        <BaseAlert v-if="forgotOpen" variant="info" message="La recuperación de contraseña no está disponible en esta demo." dismissible @dismiss="forgotOpen = false" />
      </Transition>
      <Transition name="fade">
        <BaseAlert
          v-if="auth.error"
          :title="auth.error.data.title"
          :message="auth.error.data.message"
          dismissible
          @dismiss="auth.clearError"
        />
      </Transition>

      <div class="pt-4">
        <BaseButton type="submit" block :loading="auth.loading" :disabled="!isValid">Inicia sesión</BaseButton>
      </div>
    </form>

    <p class="mt-6 text-center text-xs text-ink-700">
      ¿No tienes cuenta?
      <NuxtLink to="/registro" class="text-ink-900 underline">Regístrate aquí</NuxtLink>
    </p>

    <button
      type="button"
      class="mt-10 w-full rounded-md border border-dashed border-ink-200 p-3 text-center text-[11px] text-ink-500 hover:bg-white"
      @click="fillDemo"
    >
      Cuenta de prueba: <strong class="text-ink-900">{{ DEMO_USER.email }}</strong> · {{ DEMO_USER.password }}
      <span class="mt-1 block font-semibold text-mint-700 underline">Usar cuenta de prueba</span>
    </button>
  </div>
</template>
