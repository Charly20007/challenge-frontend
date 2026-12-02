import { create } from 'zustand'
import { toAPIError } from '@/services/errors'
import { exchangeService } from '@/services/exchange.service'
import type { APIError } from '@/types/api'
import type { Currency, ExchangeRate, Quote } from '@/types/exchange'
import { parseAmount } from '@/utils/format'

export const MIN_AMOUNT = 1
export const MAX_AMOUNT = 1_000_000
export const DEBOUNCE_MS = 350

/** Estimación local: PEN→USD usa venta (ask); USD→PEN usa compra (bid). */
export function estimateExchange(amount: number, origin: Currency, rate: Pick<ExchangeRate, 'bid' | 'ask'>) {
  const appliedRate = origin === 'PEN' ? rate.ask : rate.bid
  const exchange = origin === 'PEN' ? amount / appliedRate : amount * appliedRate
  return { rate: appliedRate, exchange: Math.round(exchange * 100) / 100 }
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
  exchange: number
  appliedRate: number
  savings: { amount: string; currency: string } | null
  calculating: boolean
  calcError: APIError | null
  fetchRate: () => Promise<void>
  init: () => Promise<void>
  setAmount: (value: string) => void
  swapCurrencies: () => void
  calculate: () => Promise<void>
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
      exchange: estimate?.exchange ?? 0,
      appliedRate: estimate?.rate ?? get().appliedRate,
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
    exchange: 0,
    appliedRate: 0,
    savings: null,
    calculating: false,
    calcError: null,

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

    swapCurrencies() {
      set({ originCurrency: destinationOf(get().originCurrency) })
      schedule()
    },

    async calculate() {
      controller?.abort()
      const { amountInput, originCurrency } = get()
      const amount = parseAmount(amountInput)
      if (getAmountError(amount)) {
        set({ calculating: false, exchange: 0 })
        return
      }
      controller = new AbortController()
      const { signal } = controller
      try {
        const result = await exchangeService.calculate(originCurrency, destinationOf(originCurrency), amount, signal)
        if (signal.aborted) return
        const rate = get().rate
        set({
          exchange: result.exchange,
          appliedRate: result.rate,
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
  }
})

/** Selectores derivados */
export const selectDestinationCurrency = (s: ExchangeState) => destinationOf(s.originCurrency)
export const selectAmount = (s: ExchangeState) => parseAmount(s.amountInput)
export const selectAmountError = (s: ExchangeState) => getAmountError(parseAmount(s.amountInput))
export const selectCanOperate = (s: ExchangeState) =>
  !!s.rate && !selectAmountError(s) && !s.calculating && !s.calcError && s.exchange > 0
export const selectQuote = (s: ExchangeState): Quote => ({
  originCurrency: s.originCurrency,
  destinationCurrency: destinationOf(s.originCurrency),
  amount: parseAmount(s.amountInput),
  exchange: s.exchange,
  rate: s.appliedRate,
})
