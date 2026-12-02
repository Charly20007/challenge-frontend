<script setup lang="ts">
definePageMeta({ middleware: 'auth', title: 'Inicio' })
useHead({ title: 'Inicio · Kambista' })

const exchange = useExchangeStore()
const operation = useOperationStore()

async function startOperation() {
  operation.start(exchange.quote)
  await navigateTo('/operacion')
}
</script>

<template>
  <div class="mx-auto flex max-w-md flex-col items-center gap-6 pt-4">
    <ExchangeCalculator />
    <BaseButton block :disabled="!exchange.canOperate" data-testid="start-operation" @click="startOperation">Iniciar operación</BaseButton>
  </div>
</template>
