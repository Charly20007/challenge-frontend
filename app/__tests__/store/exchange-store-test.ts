import { exchangeService } from '@/services/exchange.service'
import {
  applyCouponRate,
  estimateExchange,
  selectAmountError,
  selectAppliedRate,
  selectCanOperate,
  selectExchange,
  selectKoins,
  selectQuote,
  useExchangeStore,
} from '@/store/exchange.store'

jest.mock('@/services/exchange.service')
jest.mock('@/services/mock', () => ({ delay: () => Promise.resolve(), randomId: () => 'X' }))

const RATE = { bid: 3.448, ask: 3.487, date: '2026-12-01', created: '2026-12-02T00:00:00Z' }
const mocked = jest.mocked(exchangeService)
const initialState = useExchangeStore.getState()

describe('cálculos', () => {
  it('PEN -> USD usa venta y USD -> PEN usa compra', () => {
    expect(estimateExchange(3487, 'PEN', RATE)).toEqual({ rate: 3.487, exchange: 1000 })
    expect(estimateExchange(100, 'USD', RATE)).toEqual({ rate: 3.448, exchange: 344.8 })
  })

  it('el cupón mejora el tipo de cambio a favor del usuario', () => {
    const coupon = { code: 'MICASA21', rateImprovement: 0.011 }
    expect(applyCouponRate(3.422, 'USD', coupon)).toBe(3.433)
    expect(applyCouponRate(3.487, 'PEN', coupon)).toBe(3.476)
    expect(applyCouponRate(3.487, 'PEN', null)).toBe(3.487)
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
    expect(selectExchange(state)).toBe(3448)
    expect(selectKoins(state)).toBe(1000)
    expect(selectCanOperate(state)).toBe(true)
  })

  it('estima al instante y llama a la API una sola vez (debounce)', async () => {
    await useExchangeStore.getState().init()
    await jest.runAllTimersAsync()
    mocked.calculate.mockClear()

    useExchangeStore.getState().setAmount('10')
    useExchangeStore.getState().setAmount('100')
    expect(selectExchange(useExchangeStore.getState())).toBe(344.8)
    expect(useExchangeStore.getState().calculating).toBe(true)

    await jest.runAllTimersAsync()
    expect(mocked.calculate).toHaveBeenCalledTimes(1)
    expect(useExchangeStore.getState().calculating).toBe(false)
  })

  it('las pestañas Compra/Venta definen la moneda de origen', async () => {
    await useExchangeStore.getState().init()
    useExchangeStore.getState().setOriginCurrency('PEN')
    await jest.runAllTimersAsync()
    expect(selectQuote(useExchangeStore.getState())).toMatchObject({ originCurrency: 'PEN', destinationCurrency: 'USD', exchange: 286.78 })
  })

  it('aplica un cupón válido y lo refleja en la cotización', async () => {
    await useExchangeStore.getState().init()
    await jest.runAllTimersAsync()
    await expect(useExchangeStore.getState().applyCoupon('micasa21')).resolves.toBe(true)
    const state = useExchangeStore.getState()
    expect(selectAppliedRate(state)).toBe(3.459)
    expect(selectQuote(state)).toMatchObject({ rate: 3.459, baseRate: 3.448, couponCode: 'MICASA21', exchange: 3459 })
  })

  it('muestra error con un cupón inválido', async () => {
    await expect(useExchangeStore.getState().applyCoupon('NOEXISTE')).resolves.toBe(false)
    expect(useExchangeStore.getState().couponError).toMatch(/no existe/)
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
