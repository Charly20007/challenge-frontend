<template>
  <div class="flex min-h-dvh flex-col">
    <AppHeader />
    <main class="flex-1">
      <slot />
    </main>
    <footer class="border-t border-ink-100 py-6 text-center text-xs text-ink-500">
      Prueba técnica · Datos de login, registro y operaciones simulados
    </footer>
  </div>
</template>
