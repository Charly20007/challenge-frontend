import { create } from 'zustand'
import { couponService } from '@/services/coupon.service'
import { toAPIError } from '@/services/errors'
import { exchangeService } from '@/services/exchange.service'
import type { APIError } from '@/types/api'
import type { Coupon, Currency, ExchangeRate, Quote } from '@/types/exchange'
import { parseAmount } from '@/utils/format'

export const MIN_AMOUNT = 1
export const MAX_AMOUNT = 1_000_000
export const DEBOUNCE_MS = 350

const round2 = (value: number) => Math.round(value * 100) / 100

/** Monto que recibe el usuario con un tipo de cambio dado. */
export function convert(amount: number, origin: Currency, rate: number) {
  return round2(origin === 'PEN' ? amount / rate : amount * rate)
}

/** Estimación local: PEN→USD usa venta (ask); USD→PEN usa compra (bid). */
export function estimateExchange(amount: number, origin: Currency, rate: Pick<ExchangeRate, 'bid' | 'ask'>) {
  const appliedRate = origin === 'PEN' ? rate.ask : rate.bid
  return { rate: appliedRate, exchange: convert(amount, origin, appliedRate) }
}

/** El cupón mejora el tipo de cambio a favor del usuario. */
export function applyCouponRate(rate: number, origin: Currency, coupon: Coupon | null) {
  if (!coupon || rate <= 0) return rate
  return Number((origin === 'PEN' ? rate - coupon.rateImprovement : rate + coupon.rateImprovement).toFixed(3))
}

export function getAmountError(amount: number): string | null {
  if (amount <= 0) return 'Ingresa un monto'
  if (amount < MIN_AMOUNT) return `El monto mínimo es ${MIN_AMOUNT}`
  if (amount > MAX_AMOUNT) return 'Para montos mayores contáctanos'
  return null
}

interface ExchangeState {
  rate: ExchangeRate | null
  rateLoading: boolean
  rateError: APIError | null
  originCurrency: Currency
  amountInput: string
  /** Respuesta de la API (sin cupón). */
  apiExchange: number
  apiRate: number
  savings: { amount: string; currency: string } | null
  calculating: boolean
  calcError: APIError | null
  coupon: Coupon | null
  couponLoading: boolean
  couponError: string | null
  fetchRate: () => Promise<void>
  init: () => Promise<void>
  setAmount: (value: string) => void
  setOriginCurrency: (currency: Currency) => void
  swapCurrencies: () => void
  calculate: () => Promise<void>
  applyCoupon: (code: string) => Promise<boolean>
  removeCoupon: () => void
}

const destinationOf = (origin: Currency): Currency => (origin === 'PEN' ? 'USD' : 'PEN')

let timer: ReturnType<typeof setTimeout> | undefined
let controller: AbortController | undefined

export const useExchangeStore = create<ExchangeState>()((set, get) => {
  /** Estimación inmediata + confirmación de la API con debounce. */
  function schedule() {
    const { rate, amountInput, originCurrency } = get()
    const amount = parseAmount(amountInput)
    const invalid = !!getAmountError(amount)
    const estimate = rate && !invalid ? estimateExchange(amount, originCurrency, rate) : null
    set({
      calcError: null,
      apiExchange: estimate?.exchange ?? 0,
      apiRate: estimate?.rate ?? get().apiRate,
      calculating: !invalid,
    })
    clearTimeout(timer)
    timer = setTimeout(() => void get().calculate(), DEBOUNCE_MS)
  }

  return {
    rate: null,
    rateLoading: false,
    rateError: null,
    originCurrency: 'USD',
    amountInput: '1000',
    apiExchange: 0,
    apiRate: 0,
    savings: null,
    calculating: false,
    calcError: null,
    coupon: null,
    couponLoading: false,
    couponError: null,

    async fetchRate() {
      set({ rateLoading: true, rateError: null })
      try {
        set({ rate: await exchangeService.getCurrentRate() })
      } catch (error) {
        set({ rateError: toAPIError(error) })
      } finally {
        set({ rateLoading: false })
      }
    },

    async init() {
      await get().fetchRate()
      if (get().rate) schedule()
    },

    setAmount(value) {
      set({ amountInput: value })
      schedule()
    },

    setOriginCurrency(currency) {
      if (currency === get().originCurrency) return
      set({ originCurrency: currency })
      schedule()
    },

    swapCurrencies() {
      set({ originCurrency: destinationOf(get().originCurrency) })
      schedule()
    },

    async calculate() {
      controller?.abort()
      const { amountInput, originCurrency } = get()
      const amount = parseAmount(amountInput)
      if (getAmountError(amount)) {
        set({ calculating: false, apiExchange: 0 })
        return
      }
      controller = new AbortController()
      const { signal } = controller
      try {
        const result = await exchangeService.calculate(originCurrency, destinationOf(originCurrency), amount, signal)
        if (signal.aborted) return
        const rate = get().rate
        set({
          apiExchange: result.exchange,
          apiRate: result.rate,
          savings: result.savings,
          rate: rate ? { ...rate, ...result.tc } : rate,
          calcError: result.data.operate
            ? null
            : { success: false, data: { name: 'SERVER_ERROR', title: 'Fuera de horario', message: result.data.msg } },
          calculating: false,
        })
      } catch (error) {
        if (signal.aborted) return
        set({ calcError: toAPIError(error), calculating: false })
      }
    },

    async applyCoupon(code) {
      if (!code.trim()) {
        set({ couponError: 'Ingresa un cupón' })
        return false
      }
      set({ couponLoading: true, couponError: null })
      try {
        const response = await couponService.validate(code)
        if (!response.success) {
          set({ couponError: response.data.message })
          return false
        }
        set({ coupon: response.data })
        return true
      } finally {
        set({ couponLoading: false })
      }
    },

    removeCoupon: () => set({ coupon: null, couponError: null }),
  }
})

/** Selectores derivados */
export const selectDestinationCurrency = (s: ExchangeState) => destinationOf(s.originCurrency)
export const selectAmount = (s: ExchangeState) => parseAmount(s.amountInput)
export const selectAmountError = (s: ExchangeState) => getAmountError(parseAmount(s.amountInput))
export const selectAppliedRate = (s: ExchangeState) => applyCouponRate(s.apiRate, s.originCurrency, s.coupon)
export const selectExchange = (s: ExchangeState) =>
  s.coupon && s.apiRate > 0 ? convert(parseAmount(s.amountInput), s.originCurrency, selectAppliedRate(s)) : s.apiExchange
export const selectCanOperate = (s: ExchangeState) =>
  !!s.rate && !selectAmountError(s) && !s.calculating && !s.calcError && s.apiExchange > 0
/** Koins de demostración: 1 koin por cada dólar cambiado. */
export const selectKoins = (s: ExchangeState) =>
  Math.floor(s.originCurrency === 'USD' ? parseAmount(s.amountInput) : selectExchange(s))
export const selectQuote = (s: ExchangeState): Quote => ({
  originCurrency: s.originCurrency,
  destinationCurrency: destinationOf(s.originCurrency),
  amount: parseAmount(s.amountInput),
  exchange: selectExchange(s),
  rate: selectAppliedRate(s),
  baseRate: s.apiRate,
  couponCode: s.coupon?.code ?? null,
})
