<script setup lang="ts">
import { formatAmount } from '~/utils/format'

defineProps<{ title: string }>()
const emit = defineEmits<{ menu: [] }>()

const auth = useAuthStore()
const operation = useOperationStore()
const accounts = useAccountsStore()
const menuOpen = ref(false)

async function logout() {
  menuOpen.value = false
  auth.logout()
  await navigateTo('/login')
  operation.reset()
  operation.clearHistory()
  accounts.reset()
}
</script>

<template>
  <header class="flex h-20 items-center gap-4 border-b border-ink-100 bg-white px-4 sm:px-8">
    <button type="button" class="rounded p-1 lg:hidden" aria-label="Abrir menú" @click="emit('menu')">
      <svg class="size-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
        <path stroke-linecap="round" d="M4 7h16M4 12h16M4 17h16" />
      </svg>
    </button>
    <h1 class="text-xl font-bold">{{ title }}</h1>
    <p class="mx-auto hidden text-center text-xs leading-5 text-ink-900 md:block">
      Horario: Lunes a viernes 9:00 am a 7:00 pm<br />Sábados de 09:00 am a 2:00 pm
    </p>
    <p class="ml-auto hidden text-xs sm:block md:ml-0">
      Tienes <strong>{{ formatAmount(auth.user?.koinks ?? 0, 0) }}</strong> Koinks 🪙
    </p>
    <div class="relative">
      <button
        type="button"
        class="flex items-center gap-2 rounded-md px-2 py-1 text-xs font-semibold uppercase hover:bg-ink-50"
        :aria-expanded="menuOpen"
        :aria-label="`Menú de usuario: ${auth.user?.firstName ?? ''}`"
        aria-haspopup="menu"
        @click="menuOpen = !menuOpen"
      >
        <span class="grid size-7 place-items-center rounded-md border border-ink-900"><AppIcon name="user" :size="16" /></span>
        <span class="hidden sm:inline">{{ auth.user?.firstName }}</span>
        <AppIcon name="chevron-down" :size="14" />
      </button>
      <Transition name="fade">
        <div v-if="menuOpen" role="menu" class="absolute right-0 z-30 mt-2 w-56 rounded-md bg-white p-2 shadow-card">
          <p class="px-3 py-2 text-xs text-ink-500">{{ auth.user?.email }}</p>
          <button type="button" role="menuitem" class="flex w-full items-center gap-2 rounded px-3 py-2 text-sm hover:bg-ink-50" @click="logout">
            <AppIcon name="logout" :size="16" /> Cerrar sesión
          </button>
        </div>
      </Transition>
    </div>
  </header>
</template>
