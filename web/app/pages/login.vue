<script setup lang="ts">
import { DEMO_USER } from '~/services/auth.service'
import { isEmail, required } from '~/utils/validators'

definePageMeta({ layout: 'auth', middleware: 'guest' })
useHead({ title: 'Iniciar sesión · Kambista' })

const auth = useAuthStore()
const route = useRoute()
onMounted(auth.clearError)

const { values, errors, touch, validate } = useForm(
  { email: '', password: '' },
  {
    email: [required('Ingresa tu correo'), isEmail],
    password: [required('Ingresa tu contraseña')],
  },
)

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
    <h1 class="text-3xl font-extrabold">Inicia sesión</h1>
    <p class="mt-2 text-sm text-ink-500">Ingresa a tu cuenta para cambiar al mejor precio.</p>

    <form class="mt-8 space-y-5" novalidate @submit.prevent="onSubmit">
      <BaseInput
        v-model="values.email"
        label="Correo electrónico"
        type="email"
        inputmode="email"
        autocomplete="email"
        placeholder="tucorreo@ejemplo.com"
        :error="errors.email"
        @blur="touch('email')"
        @update:model-value="touch('email')"
      />
      <BaseInput
        v-model="values.password"
        label="Contraseña"
        type="password"
        autocomplete="current-password"
        placeholder="Ingresa tu contraseña"
        :error="errors.password"
        @blur="touch('password')"
      />

      <Transition name="fade">
        <BaseAlert
          v-if="auth.error"
          :title="auth.error.data.title"
          :message="auth.error.data.message"
          dismissible
          @dismiss="auth.clearError"
        />
      </Transition>

      <BaseButton type="submit" block :loading="auth.loading">Iniciar sesión</BaseButton>
    </form>

    <p class="mt-6 text-center text-sm text-ink-500">
      ¿Aún no tienes cuenta?
      <NuxtLink to="/registro" class="font-bold text-ink-900 underline decoration-mint-500 decoration-2 underline-offset-4">
        Regístrate
      </NuxtLink>
    </p>

    <BaseAlert
      class="mt-8"
      variant="info"
      title="Cuenta de prueba"
      :message="`${DEMO_USER.email} · ${DEMO_USER.password}`"
    />
    <button type="button" class="mt-2 text-xs font-semibold text-ink-500 underline" @click="fillDemo">
      Usar cuenta de prueba
    </button>
  </div>
</template>
