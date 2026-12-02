<script setup lang="ts">
/** Barra superior de la operación: logo, stepper de 3 pasos y "Volver". */
const route = useRoute()
const STEP_INDEX: Record<string, number> = { details: 0, transfer: 1, voucher: 2, success: 3 }
const current = computed(() => STEP_INDEX[route.meta.operationStep as string] ?? 0)
const backTo = computed(() => route.meta.backTo as string | undefined)
</script>

<template>
  <div class="flex min-h-dvh flex-col">
    <header class="bg-white">
      <div class="flex h-16 items-center gap-4 px-6 sm:px-10">
        <NuxtLink to="/" aria-label="Ir al inicio"><AppLogo /></NuxtLink>
        <div class="flex flex-1 justify-center">
          <OperationStepper v-if="current < 3" :current="current" />
        </div>
        <NuxtLink
          v-if="backTo"
          :to="backTo"
          class="inline-flex items-center gap-1 text-sm font-bold text-ink-900 hover:underline"
        >
          <AppIcon name="chevron-left" :size="16" /> Volver
        </NuxtLink>
        <span v-else class="w-16" />
      </div>
    </header>
    <main class="flex-1 px-4 py-8">
      <slot />
    </main>
    <AppWhatsAppButton />
  </div>
</template>
