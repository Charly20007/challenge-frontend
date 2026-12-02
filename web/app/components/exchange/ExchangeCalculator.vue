<script setup lang="ts">
import { formatAmount, formatRate, sanitizeAmountInput } from '~/utils/format'

/** Calculadora del Figma: pestañas Compra/Venta, montos, ahorro, Koinks y cupón. */
const exchange = useExchangeStore()

const RATE_REFRESH_MS = 60_000
let interval: ReturnType<typeof setInterval> | undefined

onMounted(() => {
  void (exchange.rate ? exchange.fetchRate() : exchange.init())
  interval = setInterval(exchange.fetchRate, RATE_REFRESH_MS)
})
onBeforeUnmount(() => clearInterval(interval))

// Compra: Kambista compra tus dólares (envías USD). Venta: Kambista te vende dólares (envías PEN).
const tabs = computed(() => [
  { origin: 'USD' as const, label: 'Compra', value: exchange.rate?.bid },
  { origin: 'PEN' as const, label: 'Venta', value: exchange.rate?.ask },
])

const rotation = ref(0)
function swap() {
  rotation.value += 180
  exchange.swapCurrencies()
}

const couponInput = ref('')
const receiveValue = computed(() => (exchange.exchange > 0 ? formatAmount(exchange.exchange) : '0.00'))
</script>

<template>
  <section class="w-full max-w-md overflow-hidden rounded-lg bg-white shadow-card" aria-label="Calculadora de tipo de cambio">
    <div role="tablist" class="grid grid-cols-2">
      <button
        v-for="tab in tabs"
        :key="tab.label"
        type="button"
        role="tab"
        :aria-selected="exchange.originCurrency === tab.origin"
        class="h-12 text-sm transition"
        :class="exchange.originCurrency === tab.origin ? 'bg-ink-900 font-bold text-white' : 'bg-white text-ink-400 hover:text-ink-700'"
        @click="exchange.setOriginCurrency(tab.origin)"
      >
        {{ tab.label }}: {{ tab.value ? formatRate(tab.value) : '—' }}
      </button>
    </div>

    <div class="px-8 pt-6 pb-6">
      <BaseAlert v-if="exchange.rateError" class="mb-4" :title="exchange.rateError.data.title" :message="exchange.rateError.data.message" />

      <div class="relative space-y-2">
        <ExchangeAmountField
          label="¿Cuánto envías?"
          :currency="exchange.originCurrency"
          :value="exchange.amountInput"
          :invalid="!!exchange.amountError"
          @input="(raw) => exchange.setAmount(sanitizeAmountInput(raw))"
          @currency="swap"
        />
        <button
          type="button"
          class="absolute top-1/2 left-1/2 z-10 grid size-8 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-ink-200 bg-white text-ink-900 shadow-sm transition-transform duration-300 hover:bg-ink-50"
          :style="{ transform: `translate(-50%, -50%) rotate(${rotation}deg)` }"
          aria-label="Invertir monedas"
          data-testid="swap"
          @click="swap"
        >
          <AppIcon name="swap" :size="16" />
        </button>
        <ExchangeAmountField
          label="Entonces recibes"
          :currency="exchange.destinationCurrency"
          :value="receiveValue"
          :loading="exchange.calculating"
          readonly
          @currency="swap"
        />
      </div>

      <Transition name="fade" mode="out-in">
        <p v-if="exchange.amountError || exchange.calcError" class="mt-2 text-[11px] font-medium text-danger-600" role="alert">
          {{ exchange.amountError ?? exchange.calcError?.data.message }}
        </p>
      </Transition>

      <div class="mt-3 flex justify-between text-xs">
        <div>
          <p>Ahorro estimado:</p>
          <p class="font-semibold">{{ exchange.savings ? `${exchange.savings.currency} ${exchange.savings.amount}` : '—' }}</p>
        </div>
        <div class="text-right">
          <p>Koinks:</p>
          <p class="font-semibold">🪙 {{ formatAmount(exchange.koinks, 0) }}</p>
        </div>
      </div>

      <div v-if="exchange.coupon" class="mt-4 flex h-10 items-center justify-between rounded-md bg-mint-100 px-3 text-xs">
        <span>Cupón <strong>{{ exchange.coupon.code }}</strong> aplicado · T.C. {{ formatRate(exchange.appliedRate) }}</span>
        <button type="button" class="rounded p-0.5 hover:bg-mint-300" aria-label="Quitar cupón" @click="exchange.removeCoupon()">
          <AppIcon name="close" :size="14" />
        </button>
      </div>
      <form v-else class="mt-4 flex h-10 overflow-hidden rounded-md border shadow-sm" :class="exchange.couponError ? 'border-danger-600' : 'border-ink-200'" @submit.prevent="exchange.applyCoupon(couponInput)">
        <span class="grid w-10 place-items-center text-ink-700"><AppIcon name="award" :size="18" /></span>
        <input
          v-model="couponInput"
          aria-label="Cupón"
          placeholder="Ingresa el cupón"
          class="min-w-0 flex-1 bg-transparent text-center text-xs uppercase outline-none placeholder:normal-case placeholder:text-ink-300"
        />
        <button type="submit" class="w-24 bg-ink-900 text-[11px] font-semibold text-white uppercase hover:bg-ink-800" :disabled="exchange.couponLoading">
          {{ exchange.couponLoading ? '...' : 'Aplicar' }}
        </button>
      </form>
      <Transition name="fade">
        <p v-if="exchange.couponError" class="mt-1 text-[11px] font-medium text-danger-600" role="alert">{{ exchange.couponError }}</p>
      </Transition>

      <p class="mt-5 flex items-center justify-center gap-2 text-xs">
        <AppIcon name="award" :size="20" class="text-mint-600" />
        <span>
          ¿Monto mayor a $5.000 o S/18.000?<br />
          <strong class="underline">¡Obtén un Tipo de Cambio Preferencial!</strong>
        </span>
      </p>
    </div>
  </section>
</template>
