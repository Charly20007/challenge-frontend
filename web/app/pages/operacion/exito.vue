<script setup lang="ts">
import { formatMoney } from '~/utils/format'

definePageMeta({ middleware: 'operation-step', operationStep: 'success' })
useHead({ title: 'Constancia enviada · Kambista' })

const operation = useOperationStore()
const created = computed(() => operation.operation)

async function goHome() {
  await navigateTo('/')
  operation.reset()
}
</script>

<template>
  <div v-if="created" class="mx-auto max-w-sm">
    <section class="rounded-lg bg-white px-6 py-6 shadow-card">
      <IllustrationBadge icon="sparkles" class="success-pop mx-auto" />
      <h1 class="mt-4 border-b border-ink-200 pb-4 text-center text-lg font-bold">¡Constancia enviada!</h1>
      <dl class="mt-4 space-y-3 text-xs" data-testid="operation-summary">
        <div>
          <div class="flex justify-between">
            <dt class="font-bold">Código Kambista</dt>
            <dd class="font-bold">{{ created.id }}</dd>
          </div>
          <p class="mt-0.5 text-[11px] text-ink-700">*Usa tu código para dar seguimiento a tu operación.</p>
        </div>
        <div class="flex justify-between">
          <dt class="font-bold">Monto a recibir</dt>
          <dd class="font-bold">{{ formatMoney(created.quote.exchange, created.quote.destinationCurrency) }}</dd>
        </div>
        <div class="flex justify-between">
          <dt class="font-bold">Tiempo estimado de espera</dt>
          <dd class="font-bold">{{ created.estimatedTime }}</dd>
        </div>
      </dl>
    </section>

    <div class="mt-4 rounded-lg bg-gradient-to-r from-[#c3b5f7] via-[#f6b3c7] to-[#ffc9a3] px-4 py-4 text-center text-sm font-bold">
      Disfruta de <span class="rounded bg-[#ffd84d] px-1.5">descuentos</span>
      <span class="block text-white">en los mejores comercios</span>
    </div>

    <p class="mt-5 text-center text-xs">Verificaremos tu operación. Puedes ver su estado en "Mis operaciones".</p>

    <BaseButton block class="mt-5" @click="goHome">Volver a inicio</BaseButton>
  </div>
</template>

<style scoped>
.success-pop {
  animation: pop 0.45s cubic-bezier(0.34, 1.56, 0.64, 1) both;
}
@media (prefers-reduced-motion: reduce) {
  .success-pop {
    animation: none;
  }
}
</style>
