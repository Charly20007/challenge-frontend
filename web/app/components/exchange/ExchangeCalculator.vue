<script setup lang="ts">
import { formatAmount, formatRate, sanitizeAmountInput } from '~/utils/format'

const emit = defineEmits<{ start: [] }>()
const exchange = useExchangeStore()

const RATE_REFRESH_MS = 60_000
let interval: ReturnType<typeof setInterval> | undefined

onMounted(() => {
  exchange.init()
  interval = setInterval(exchange.fetchRate, RATE_REFRESH_MS)
})
onBeforeUnmount(() => clearInterval(interval))

const swapped = ref(false)
function swap() {
  swapped.value = !swapped.value
  exchange.swapCurrencies()
}

function onAmountInput(raw: string) {
  exchange.setAmount(sanitizeAmountInput(raw))
}

const receiveValue = computed(() => (exchange.exchange > 0 ? formatAmount(exchange.exchange) : '0.00'))
</script>

<template>
  <BaseCard class="w-full max-w-md">
    <h2 class="text-center text-lg font-extrabold">Tipo de cambio hoy</h2>

    <BaseAlert
      v-if="exchange.rateError"
      class="mt-4"
      :title="exchange.rateError.data.title"
      :message="exchange.rateError.data.message"
    />
    <ExchangeRateBadges v-else class="mt-4" :bid="exchange.rate?.bid" :ask="exchange.rate?.ask" :loading="exchange.rateLoading" />

    <div class="relative mt-6 space-y-3">
      <ExchangeAmountField
        label="¿Cuánto envías?"
        :currency="exchange.originCurrency"
        :value="exchange.amountInput"
        :invalid="!!exchange.amountError"
        @input="onAmountInput"
      />
      <button
        type="button"
        class="absolute top-1/2 left-1/2 z-10 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-4 border-white bg-mint-500 text-ink-900 shadow-md transition-transform duration-300 hover:bg-mint-300"
        :class="{ 'rotate-180': swapped }"
        aria-label="Invertir monedas"
        data-testid="swap"
        @click="swap"
      >
        <svg class="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" d="M7 4v16m0 0l-3-3m3 3l3-3M17 20V4m0 0l-3 3m3-3l3 3" />
        </svg>
      </button>
      <ExchangeAmountField
        label="Entonces recibes"
        :currency="exchange.destinationCurrency"
        :value="receiveValue"
        :loading="exchange.calculating"
        readonly
      />
    </div>

    <div class="mt-3 min-h-5 text-xs">
      <Transition name="fade" mode="out-in">
        <p v-if="exchange.amountError" key="amount" class="font-medium text-danger-600" role="alert">
          {{ exchange.amountError }}
        </p>
        <p v-else-if="exchange.calcError" key="calc" class="font-medium text-danger-600" role="alert">
          {{ exchange.calcError.data.message }}
        </p>
        <p v-else-if="exchange.appliedRate" key="rate" class="flex flex-wrap justify-between gap-x-4 gap-y-1 text-ink-500">
          <span>Tipo de cambio utilizado: <strong class="text-ink-900">{{ formatRate(exchange.appliedRate) }}</strong></span>
          <span v-if="exchange.savings && Number(exchange.savings.amount) > 0">
            Ahorro estimado: <strong class="text-mint-600">{{ exchange.savings.currency }} {{ exchange.savings.amount }}</strong>
          </span>
        </p>
      </Transition>
    </div>

    <BaseButton class="mt-5" block :disabled="!exchange.canOperate" data-testid="start-operation" @click="emit('start')">
      Iniciar operación
    </BaseButton>
  </BaseCard>
</template>
