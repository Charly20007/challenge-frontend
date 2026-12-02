<script setup lang="ts">
defineProps<{ collapsed: boolean }>()
const emit = defineEmits<{ toggle: []; navigate: [] }>()

type Item = { label: string; icon: 'home' | 'history' | 'card' | 'gift' | 'percent' | 'chart' | 'coin' | 'help'; to?: string; badge?: string }

/** Menú lateral del Figma. Las opciones sin ruta están fuera del alcance del reto. */
const ITEMS: Item[] = [
  { label: 'Inicio', icon: 'home', to: '/' },
  { label: 'Historial de operaciones', icon: 'history', to: '/historial' },
  { label: 'Cuentas bancarias', icon: 'card', to: '/cuentas' },
  { label: 'Regala y gana', icon: 'gift' },
  { label: 'Kambista beneficios', icon: 'percent' },
  { label: 'Alertas de tipo de cambio', icon: 'chart' },
  { label: 'Kambi Koinks', icon: 'coin', badge: 'Nuevo' },
  { label: 'Ayuda', icon: 'help' },
]
</script>

<template>
  <nav aria-label="Menú principal" class="flex h-full flex-col bg-white">
    <div class="flex h-20 items-center justify-between px-5">
      <NuxtLink to="/" aria-label="Inicio" @click="emit('navigate')">
        <AppLogo :size="collapsed ? 'sm' : 'md'" />
      </NuxtLink>
      <button
        type="button"
        class="hidden size-6 place-items-center rounded-full bg-ink-50 text-ink-700 hover:bg-ink-100 lg:grid"
        :aria-label="collapsed ? 'Expandir menú' : 'Contraer menú'"
        @click="emit('toggle')"
      >
        <AppIcon name="chevron-left" :size="14" :class="{ 'rotate-180': collapsed }" />
      </button>
    </div>
    <ul class="flex-1 space-y-1 py-2">
      <li v-for="item in ITEMS" :key="item.label">
        <NuxtLink
          v-if="item.to"
          :to="item.to"
          class="flex items-center gap-3 px-5 py-3 text-sm text-ink-900 transition hover:bg-ink-50"
          active-class="bg-ink-50 font-semibold"
          :title="collapsed ? item.label : undefined"
          @click="emit('navigate')"
        >
          <AppIcon :name="item.icon" :size="20" class="shrink-0" />
          <span v-if="!collapsed">{{ item.label }}</span>
        </NuxtLink>
        <span
          v-else
          class="flex cursor-not-allowed items-center gap-3 px-5 py-3 text-sm text-ink-900/80"
          :title="`${item.label} (próximamente)`"
          aria-disabled="true"
        >
          <AppIcon :name="item.icon" :size="20" class="shrink-0" />
          <template v-if="!collapsed">
            {{ item.label }}
            <span v-if="item.badge" class="rounded-full bg-ink-900 px-2 py-0.5 text-[9px] font-bold text-white uppercase">{{ item.badge }}</span>
          </template>
        </span>
      </li>
    </ul>
  </nav>
</template>
