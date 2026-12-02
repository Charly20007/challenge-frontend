import { exchangeService } from '@/services/exchange.service'
import {
  estimateExchange,
  selectAmountError,
  selectCanOperate,
  selectQuote,
  useExchangeStore,
} from '@/store/exchange.store'

jest.mock('@/services/exchange.service')

const RATE = { bid: 3.448, ask: 3.487, date: '2026-12-01', created: '2026-12-02T00:00:00Z' }
const mocked = jest.mocked(exchangeService)
const initialState = useExchangeStore.getState()

describe('estimateExchange', () => {
  it('PEN -> USD usa venta y USD -> PEN usa compra', () => {
    expect(estimateExchange(3487, 'PEN', RATE)).toEqual({ rate: 3.487, exchange: 1000 })
    expect(estimateExchange(100, 'USD', RATE)).toEqual({ rate: 3.448, exchange: 344.8 })
  })
})

describe('useExchangeStore', () => {
  beforeEach(() => {
    jest.useFakeTimers()
    useExchangeStore.setState(initialState, true)
    mocked.getCurrentRate.mockResolvedValue(RATE)
    mocked.calculate.mockImplementation(async (origin, _destination, amount) => ({
      rate: origin === 'PEN' ? RATE.ask : RATE.bid,
      exchange: Math.round((origin === 'PEN' ? amount / RATE.ask : amount * RATE.bid) * 100) / 100,
      tc: { bid: RATE.bid, ask: RATE.ask },
      data: { operate: true, msg: 'Puede operar' },
      savings: { amount: '1.00', currency: 'S/' },
    }))
  })

  afterEach(() => {
    jest.useRealTimers()
    jest.clearAllMocks()
  })

  it('carga el tipo de cambio y calcula el monto inicial', async () => {
    await useExchangeStore.getState().init()
    await jest.runAllTimersAsync()
    const state = useExchangeStore.getState()
    expect(state.rate).toMatchObject({ bid: 3.448, ask: 3.487 })
    expect(state.exchange).toBe(3448)
    expect(selectCanOperate(state)).toBe(true)
  })

  it('estima al instante y llama a la API una sola vez (debounce)', async () => {
    await useExchangeStore.getState().init()
    await jest.runAllTimersAsync()
    mocked.calculate.mockClear()

    useExchangeStore.getState().setAmount('10')
    useExchangeStore.getState().setAmount('100')
    expect(useExchangeStore.getState().exchange).toBe(344.8)
    expect(useExchangeStore.getState().calculating).toBe(true)

    await jest.runAllTimersAsync()
    expect(mocked.calculate).toHaveBeenCalledTimes(1)
    expect(useExchangeStore.getState().calculating).toBe(false)
  })

  it('invierte la dirección del cambio', async () => {
    await useExchangeStore.getState().init()
    useExchangeStore.getState().swapCurrencies()
    await jest.runAllTimersAsync()
    const quote = selectQuote(useExchangeStore.getState())
    expect(quote).toMatchObject({ originCurrency: 'PEN', destinationCurrency: 'USD', exchange: 286.78 })
  })

  it('valida el monto', () => {
    useExchangeStore.getState().setAmount('')
    expect(selectAmountError(useExchangeStore.getState())).toBe('Ingresa un monto')
    useExchangeStore.getState().setAmount('5000000')
    expect(selectAmountError(useExchangeStore.getState())).toBe('Para montos mayores contáctanos')
  })

  it('expone el error si la API falla', async () => {
    mocked.getCurrentRate.mockRejectedValueOnce(new Error('network'))
    await useExchangeStore.getState().init()
    expect(useExchangeStore.getState().rateError?.data.name).toBe('SERVER_ERROR')
    expect(selectCanOperate(useExchangeStore.getState())).toBe(false)
  })
})
