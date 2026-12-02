import { defineStore } from 'pinia'
import { couponService } from '~/services/coupon.service'
import { toAPIError } from '~/services/errors'
import { exchangeService } from '~/services/exchange.service'
import type { APIError } from '~/types/api'
import type { Coupon, Currency, ExchangeRate, Quote } from '~/types/exchange'
import { parseAmount } from '~/utils/format'

export const MIN_AMOUNT = 1
export const MAX_AMOUNT = 1_000_000
const DEBOUNCE_MS = 350

const round2 = (value: number) => Math.round(value * 100) / 100

/** Monto que recibe el usuario con un tipo de cambio dado. */
export function convert(amount: number, origin: Currency, rate: number) {
  return round2(origin === 'PEN' ? amount / rate : amount * rate)
}

/** Cálculo local con el tipo de cambio vigente (mientras responde la API). */
export function estimateExchange(amount: number, origin: Currency, rate: Pick<ExchangeRate, 'bid' | 'ask'>) {
  // PEN -> USD: Kambista te vende dólares (ask). USD -> PEN: te compra dólares (bid).
  const appliedRate = origin === 'PEN' ? rate.ask : rate.bid
  return { rate: appliedRate, exchange: convert(amount, origin, appliedRate) }
}

/** El cupón mejora el tipo de cambio a favor del usuario. */
export function applyCouponRate(rate: number, origin: Currency, coupon: Coupon | null) {
  if (!coupon || rate <= 0) return rate
  return Number((origin === 'PEN' ? rate - coupon.rateImprovement : rate + coupon.rateImprovement).toFixed(3))
}

export const useExchangeStore = defineStore('exchange', () => {
  const rate = ref<ExchangeRate | null>(null)
  const rateLoading = ref(false)
  const rateError = ref<APIError | null>(null)

  const originCurrency = ref<Currency>('USD')
  const destinationCurrency = computed<Currency>(() => (originCurrency.value === 'PEN' ? 'USD' : 'PEN'))
  const amountInput = ref('1000')
  const amount = computed(() => parseAmount(amountInput.value))

  // Respuesta de la API (sin cupón)
  const apiExchange = ref(0)
  const apiRate = ref(0)
  const savings = ref<{ amount: string; currency: string } | null>(null)
  const calculating = ref(false)
  const calcError = ref<APIError | null>(null)

  const coupon = ref<Coupon | null>(null)
  const couponLoading = ref(false)
  const couponError = ref<string | null>(null)

  const appliedRate = computed(() => applyCouponRate(apiRate.value, originCurrency.value, coupon.value))
  const exchange = computed(() =>
    coupon.value && apiRate.value > 0 ? convert(amount.value, originCurrency.value, appliedRate.value) : apiExchange.value,
  )
  /** Koinks de demostración: 1 por cada dólar cambiado. */
  const koinks = computed(() => Math.floor(originCurrency.value === 'USD' ? amount.value : exchange.value))

  const amountError = computed(() => {
    if (amount.value <= 0) return 'Ingresa un monto'
    if (amount.value < MIN_AMOUNT) return `El monto mínimo es ${MIN_AMOUNT}`
    if (amount.value > MAX_AMOUNT) return 'Para montos mayores contáctanos'
    return null
  })

  const canOperate = computed(
    () => !!rate.value && !amountError.value && !calculating.value && !calcError.value && apiExchange.value > 0,
  )

  const quote = computed<Quote>(() => ({
    originCurrency: originCurrency.value,
    destinationCurrency: destinationCurrency.value,
    amount: amount.value,
    exchange: exchange.value,
    rate: appliedRate.value,
    baseRate: apiRate.value,
    couponCode: coupon.value?.code ?? null,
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
      apiExchange.value = 0
      return
    }
    controller = new AbortController()
    const { signal } = controller
    try {
      const result = await exchangeService.calculate(originCurrency.value, destinationCurrency.value, amount.value, signal)
      if (signal.aborted) return
      apiExchange.value = result.exchange
      apiRate.value = result.rate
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
      apiExchange.value = estimate.exchange
      apiRate.value = estimate.rate
    } else {
      apiExchange.value = 0
    }
    calculating.value = !amountError.value
    clearTimeout(timer)
    timer = setTimeout(calculate, DEBOUNCE_MS)
  }

  function setAmount(value: string) {
    amountInput.value = value
    scheduleCalculation()
  }

  function setOriginCurrency(currency: Currency) {
    if (currency === originCurrency.value) return
    originCurrency.value = currency
    scheduleCalculation()
  }

  function swapCurrencies() {
    originCurrency.value = destinationCurrency.value
    scheduleCalculation()
  }

  async function applyCoupon(code: string): Promise<boolean> {
    if (!code.trim()) {
      couponError.value = 'Ingresa un cupón'
      return false
    }
    couponLoading.value = true
    couponError.value = null
    try {
      const response = await couponService.validate(code)
      if (!response.success) {
        couponError.value = response.data.message
        return false
      }
      coupon.value = response.data
      return true
    } finally {
      couponLoading.value = false
    }
  }

  function removeCoupon() {
    coupon.value = null
    couponError.value = null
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
    koinks,
    calculating,
    calcError,
    coupon,
    couponLoading,
    couponError,
    canOperate,
    quote,
    init,
    fetchRate,
    calculate,
    setAmount,
    setOriginCurrency,
    swapCurrencies,
    applyCoupon,
    removeCoupon,
  }
})
