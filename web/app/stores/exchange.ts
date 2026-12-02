import { defineStore } from 'pinia'
import { toAPIError } from '~/services/errors'
import { exchangeService } from '~/services/exchange.service'
import type { APIError } from '~/types/api'
import type { Currency, ExchangeRate, Quote } from '~/types/exchange'
import { parseAmount } from '~/utils/format'

export const MIN_AMOUNT = 1
export const MAX_AMOUNT = 1_000_000
const DEBOUNCE_MS = 350

/** Cálculo local con el tipo de cambio vigente (mientras responde la API). */
export function estimateExchange(amount: number, origin: Currency, rate: Pick<ExchangeRate, 'bid' | 'ask'>) {
  // PEN -> USD: Kambista te vende dólares (ask). USD -> PEN: te compra dólares (bid).
  const appliedRate = origin === 'PEN' ? rate.ask : rate.bid
  const exchange = origin === 'PEN' ? amount / appliedRate : amount * appliedRate
  return { rate: appliedRate, exchange: Math.round(exchange * 100) / 100 }
}

export const useExchangeStore = defineStore('exchange', () => {
  const rate = ref<ExchangeRate | null>(null)
  const rateLoading = ref(false)
  const rateError = ref<APIError | null>(null)

  const originCurrency = ref<Currency>('USD')
  const destinationCurrency = computed<Currency>(() => (originCurrency.value === 'PEN' ? 'USD' : 'PEN'))
  const amountInput = ref('1000')
  const amount = computed(() => parseAmount(amountInput.value))

  const exchange = ref(0)
  const appliedRate = ref(0)
  const savings = ref<{ amount: string; currency: string } | null>(null)
  const calculating = ref(false)
  const calcError = ref<APIError | null>(null)

  const amountError = computed(() => {
    if (amount.value <= 0) return 'Ingresa un monto'
    if (amount.value < MIN_AMOUNT) return `El monto mínimo es ${MIN_AMOUNT}`
    if (amount.value > MAX_AMOUNT) return 'Para montos mayores contáctanos'
    return null
  })

  const canOperate = computed(
    () => !!rate.value && !amountError.value && !calculating.value && !calcError.value && exchange.value > 0,
  )

  const quote = computed<Quote>(() => ({
    originCurrency: originCurrency.value,
    destinationCurrency: destinationCurrency.value,
    amount: amount.value,
    exchange: exchange.value,
    rate: appliedRate.value,
  }))

  async function fetchRate() {
    rateLoading.value = true
    rateError.value = null
    try {
      rate.value = await exchangeService.getCurrentRate()
    } catch (e) {
      rateError.value = toAPIError(e)
    } finally {
      rateLoading.value = false
    }
  }

  let timer: ReturnType<typeof setTimeout> | undefined
  let controller: AbortController | undefined

  async function calculate() {
    controller?.abort()
    if (amountError.value) {
      calculating.value = false
      exchange.value = 0
      return
    }
    controller = new AbortController()
    const { signal } = controller
    try {
      const result = await exchangeService.calculate(
        originCurrency.value,
        destinationCurrency.value,
        amount.value,
        signal,
      )
      if (signal.aborted) return
      exchange.value = result.exchange
      appliedRate.value = result.rate
      savings.value = result.savings
      rate.value = rate.value ? { ...rate.value, ...result.tc } : rate.value
      calcError.value = result.data.operate
        ? null
        : { success: false, data: { name: 'SERVER_ERROR', title: 'Fuera de horario', message: result.data.msg } }
    } catch (e) {
      if (signal.aborted) return
      calcError.value = toAPIError(e)
    } finally {
      if (!signal.aborted) calculating.value = false
    }
  }

  /** Recalcula en tiempo real: estimación local inmediata + confirmación de la API con debounce. */
  function scheduleCalculation() {
    calcError.value = null
    if (rate.value && !amountError.value) {
      const estimate = estimateExchange(amount.value, originCurrency.value, rate.value)
      exchange.value = estimate.exchange
      appliedRate.value = estimate.rate
    } else {
      exchange.value = 0
    }
    calculating.value = !amountError.value
    clearTimeout(timer)
    timer = setTimeout(calculate, DEBOUNCE_MS)
  }

  function setAmount(value: string) {
    amountInput.value = value
    scheduleCalculation()
  }

  function swapCurrencies() {
    originCurrency.value = destinationCurrency.value
    scheduleCalculation()
  }

  async function init() {
    await fetchRate()
    if (rate.value) scheduleCalculation()
  }

  return {
    rate,
    rateLoading,
    rateError,
    originCurrency,
    destinationCurrency,
    amountInput,
    amount,
    amountError,
    exchange,
    appliedRate,
    savings,
    calculating,
    calcError,
    canOperate,
    quote,
    init,
    fetchRate,
    calculate,
    setAmount,
    swapCurrencies,
  }
})
