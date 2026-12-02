<script setup lang="ts">
/** Pantalla dividida del Figma: beneficios a la izquierda y formulario a la derecha. */
const STEPS = [
  {
    icon: 'calculator' as const,
    title: 'Cotiza tu operación',
    text: ['Utiliza la calculadora para verificar el ', 'Tipo de Cambio', ' en tiempo real'],
  },
  {
    icon: 'transfer' as const,
    title: 'Realiza la transferencia',
    text: ['Envía desde tu banco el ', 'dinero', ' que desees cambiar a la cuenta de Kambista indicada'],
  },
  {
    icon: 'wallet' as const,
    title: 'Obtén tu dinero',
    text: ['El dinero será ', 'depositado', ' en tu cuenta de destino'],
  },
]
</script>

<template>
  <div class="grid min-h-dvh lg:grid-cols-2">
    <aside class="hidden flex-col items-center justify-center gap-14 bg-gradient-to-b from-indigo-700 to-indigo-900 px-12 py-16 text-white lg:flex">
      <NuxtLink to="/" aria-label="Kambista"><AppLogo light size="lg" /></NuxtLink>
      <ol class="max-w-md space-y-10">
        <li v-for="step in STEPS" :key="step.title" class="flex gap-5">
          <span class="grid size-12 shrink-0 place-items-center rounded-full bg-white/10 text-mint-500">
            <AppIcon :name="step.icon" :size="24" />
          </span>
          <div>
            <p class="text-base font-bold">{{ step.title }}</p>
            <p class="mt-1 text-sm text-white/80">
              {{ step.text[0] }}<span class="text-mint-500">{{ step.text[1] }}</span>{{ step.text[2] }}
            </p>
          </div>
        </li>
      </ol>
    </aside>
    <main class="flex flex-col bg-ink-50 px-6 py-10">
      <NuxtLink to="/" class="mb-10 lg:hidden" aria-label="Kambista"><AppLogo /></NuxtLink>
      <div class="m-auto w-full max-w-sm">
        <slot />
      </div>
    </main>
  </div>
</template>
