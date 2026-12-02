<script setup lang="ts">
/** Barra superior blanca con el logo y "Volver", fondo gris y contenido centrado. */
const route = useRoute()
const backTo = computed(() => route.meta.backTo as string | undefined)
</script>

<template>
  <div class="flex min-h-dvh flex-col">
    <header class="bg-white">
      <div class="flex h-16 items-center justify-between px-6 sm:px-10">
        <AppLogo />
        <NuxtLink v-if="backTo" :to="backTo" class="inline-flex items-center gap-1 text-sm font-semibold text-ink-900 hover:underline">
          <AppIcon name="chevron-left" :size="16" /> Volver
        </NuxtLink>
      </div>
    </header>
    <main class="flex-1 px-4 py-10">
      <slot />
    </main>
    <AppWhatsAppButton />
  </div>
</template>
