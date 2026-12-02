<script setup lang="ts">
/** Panel del usuario: menú lateral + barra superior (Figma "Inicio"). */
const route = useRoute()
const title = computed(() => (route.meta.title as string | undefined) ?? 'Inicio')
const collapsed = ref(false)
const mobileOpen = ref(false)
</script>

<template>
  <div class="flex min-h-dvh">
    <aside class="hidden shrink-0 border-r border-ink-100 transition-all lg:block" :class="collapsed ? 'w-20' : 'w-64'">
      <div class="sticky top-0 h-dvh">
        <AppSidebar :collapsed="collapsed" @toggle="collapsed = !collapsed" />
      </div>
    </aside>
    <Transition name="drawer">
      <div v-if="mobileOpen" class="fixed inset-0 z-50 bg-ink-900/50 lg:hidden" @click.self="mobileOpen = false">
        <div class="drawer-panel h-full w-64 bg-white" style="transform-origin: left">
          <AppSidebar :collapsed="false" @navigate="mobileOpen = false" />
        </div>
      </div>
    </Transition>
    <div class="flex min-w-0 flex-1 flex-col">
      <AppTopbar :title="title" @menu="mobileOpen = true" />
      <main class="flex-1 px-4 py-8 sm:px-8">
        <slot />
      </main>
    </div>
    <AppWhatsAppButton />
  </div>
</template>
