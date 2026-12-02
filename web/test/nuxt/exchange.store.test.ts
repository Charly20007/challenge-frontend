import { createPinia, setActivePinia } from 'pinia'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { exchangeService } from '~/services/exchange.service'
import { estimateExchange, useExchangeStore } from '~/stores/exchange'

const RATE = { bid: 3.448, ask: 3.487, date: '2026-12-01', created: '2026-12-02T00:00:00Z' }

describe('estimateExchange', () => {
  it('PEN -> USD usa el precio de venta (ask)', () => {
    expect(estimateExchange(3487, 'PEN', RATE)).toEqual({ rate: 3.487, exchange: 1000 })
  })
  it('USD -> PEN usa el precio de compra (bid)', () => {
    expect(estimateExchange(100, 'USD', RATE)).toEqual({ rate: 3.448, exchange: 344.8 })
  })
})

describe('useExchangeStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    vi.useFakeTimers()
    vi.spyOn(exchangeService, 'getCurrentRate').mockResolvedValue(RATE)
    vi.spyOn(exchangeService, 'calculate').mockImplementation(async (origin, _dest, amount) => ({
      rate: origin === 'PEN' ? RATE.ask : RATE.bid,
      exchange: origin === 'PEN' ? Number((amount / RATE.ask).toFixed(2)) : Number((amount * RATE.bid).toFixed(2)),
      tc: { bid: RATE.bid, ask: RATE.ask },
      data: { operate: true, msg: 'Puede operar' },
      savings: { amount: '1.00', currency: 'S/' },
    }))
  })
  afterEach(() => {
    vi.useRealTimers()
    vi.restoreAllMocks()
  })

  it('carga el tipo de cambio y calcula el monto inicial', async () => {
    const store = useExchangeStore()
    await store.init()
    await vi.runAllTimersAsync()
    expect(store.rate).toMatchObject({ bid: 3.448, ask: 3.487 })
    expect(store.exchange).toBe(3448)
    expect(store.canOperate).toBe(true)
  })

  it('muestra una estimación inmediata y aplica debounce a la API', async () => {
    const store = useExchangeStore()
    await store.init()
    await vi.runAllTimersAsync()
    vi.mocked(exchangeService.calculate).mockClear()

    store.setAmount('10')
    store.setAmount('100')
    expect(store.exchange).toBe(344.8)
    expect(store.calculating).toBe(true)

    await vi.runAllTimersAsync()
    expect(exchangeService.calculate).toHaveBeenCalledTimes(1)
    expect(store.calculating).toBe(false)
  })

  it('invierte la dirección del cambio', async () => {
    const store = useExchangeStore()
    await store.init()
    store.swapCurrencies()
    await vi.runAllTimersAsync()
    expect(store.originCurrency).toBe('PEN')
    expect(store.destinationCurrency).toBe('USD')
    expect(store.exchange).toBe(286.78)
  })

  it('valida el monto ingresado', async () => {
    const store = useExchangeStore()
    await store.init()
    store.setAmount('')
    expect(store.amountError).toBe('Ingresa un monto')
    expect(store.canOperate).toBe(false)
    store.setAmount('2000000')
    expect(store.amountError).toBe('Para montos mayores contáctanos')
  })

  it('expone el error si falla la API de tipo de cambio', async () => {
    vi.mocked(exchangeService.getCurrentRate).mockRejectedValueOnce(new Error('network'))
    const store = useExchangeStore()
    await store.init()
    expect(store.rateError?.data.name).toBe('SERVER_ERROR')
    expect(store.canOperate).toBe(false)
  })
})
