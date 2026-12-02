<script setup lang="ts">
const auth = useAuthStore()
const operation = useOperationStore()

async function logout() {
  auth.logout()
  // Primero salimos de la página para no dejar vistas activas sin datos
  await navigateTo('/login')
  operation.reset()
}
</script>

<template>
  <header class="bg-ink-900">
    <div class="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
      <NuxtLink to="/" aria-label="Ir al inicio"><AppLogo dark /></NuxtLink>

      <nav class="flex items-center gap-3 text-sm">
        <template v-if="auth.user">
          <span class="hidden text-ink-300 sm:inline">
            Hola, <strong class="text-white">{{ auth.user.firstName }}</strong>
          </span>
          <button
            type="button"
            class="rounded-xl border border-ink-700 px-4 py-2 font-semibold text-white transition hover:bg-ink-800"
            @click="logout"
          >
            Cerrar sesión
          </button>
        </template>
        <template v-else>
          <NuxtLink to="/login" class="rounded-xl px-4 py-2 font-semibold text-white hover:bg-ink-800">
            Iniciar sesión
          </NuxtLink>
          <NuxtLink
            to="/registro"
            class="rounded-xl bg-mint-500 px-4 py-2 font-bold text-ink-900 transition hover:bg-mint-300"
          >
            Regístrate
          </NuxtLink>
        </template>
      </nav>
    </div>
  </header>
</template>
