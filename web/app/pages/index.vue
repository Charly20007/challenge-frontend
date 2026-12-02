<script setup lang="ts">
useHead({ title: 'Kambista · Cambia dólares y soles online' })

const exchange = useExchangeStore()
const operation = useOperationStore()

async function startOperation() {
  operation.start(exchange.quote)
  await navigateTo('/operacion')
}

const BENEFITS = [
  { title: 'Mejor tipo de cambio', text: 'Ahorra frente a bancos y casas de cambio tradicionales.' },
  { title: 'Transferencias rápidas', text: 'Recibe tu dinero en minutos en tu cuenta.' },
  { title: '100% online y seguro', text: 'Opera desde tu banca por internet, sin efectivo.' },
]
</script>

<template>
  <div>
    <section class="relative overflow-hidden bg-ink-900 pb-24 text-white lg:pb-32">
      <div class="absolute -top-40 -right-40 size-[32rem] rounded-full bg-mint-500/10 blur-3xl" aria-hidden="true" />
      <div class="relative mx-auto grid max-w-6xl items-center gap-12 px-4 pt-12 sm:px-6 lg:grid-cols-2 lg:pt-20">
        <div>
          <p class="inline-flex rounded-full bg-mint-500/15 px-3 py-1 text-xs font-bold text-mint-500">Casa de cambio online</p>
          <h1 class="mt-5 text-4xl leading-tight font-extrabold sm:text-5xl">
            Cambia dólares y soles <span class="text-mint-500">al mejor precio</span>
          </h1>
          <p class="mt-5 max-w-md text-ink-300">
            Cotiza en tiempo real, transfiere desde tu banco y recibe tu dinero en minutos.
          </p>
          <ul class="mt-10 hidden gap-6 sm:grid sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
            <li v-for="benefit in BENEFITS" :key="benefit.title">
              <p class="font-bold">{{ benefit.title }}</p>
              <p class="mt-1 text-sm text-ink-300">{{ benefit.text }}</p>
            </li>
          </ul>
        </div>
        <div class="flex justify-center lg:justify-end">
          <ExchangeCalculator class="text-ink-900" @start="startOperation" />
        </div>
      </div>
    </section>
  </div>
</template>
