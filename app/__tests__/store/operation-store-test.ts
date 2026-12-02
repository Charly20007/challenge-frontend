import { useAccountsStore } from '@/store/accounts.store'
import { quoteExpiresAt, useOperationStore } from '@/store/operation.store'

const VOUCHER = { uri: 'file://constancia.pdf', name: 'constancia.pdf', mimeType: 'application/pdf', size: 1000 }

describe('useOperationStore', () => {
  beforeEach(() => {
    jest.useFakeTimers()
    useOperationStore.getState().reset()
    useOperationStore.getState().clearHistory()
    useAccountsStore.getState().reset()
  })
  afterEach(() => jest.useRealTimers())

  it('crea la operación, calcula el tiempo de espera y la guarda en el historial', async () => {
    const account = useAccountsStore
      .getState()
      .add({ bankId: '5', accountType: 'SAVINGS', currency: 'PEN', accountNumber: '0001234444', alias: 'Sueldo' })

    const store = useOperationStore.getState()
    store.start({ originCurrency: 'USD', destinationCurrency: 'PEN', amount: 100, exchange: 343.3, rate: 3.433, baseRate: 3.422, couponCode: 'MICASA21' })
    store.setDetails({ originBankId: '1', sourceFundId: '1', destinationAccountId: account.id })

    const promise = useOperationStore.getState().submit(VOUCHER)
    await jest.runAllTimersAsync()

    expect(await promise).toBe(true)
    const { operation, history } = useOperationStore.getState()
    expect(operation).toMatchObject({
      status: 'PENDING_VALIDATION',
      estimatedTime: '15 min',
      originBank: { alias: 'BCP' },
      destinationBank: { alias: 'Scotiabank' },
      sourceFund: { name: 'Ahorros' },
      voucher: { name: 'constancia.pdf' },
    })
    expect(operation?.id).toMatch(/^KB-/)
    expect(history).toHaveLength(1)

    // El historial se conserva al empezar una nueva operación
    useOperationStore.getState().reset()
    expect(useOperationStore.getState().history).toHaveLength(1)
  })

  it('falla si faltan datos', async () => {
    const ok = await useOperationStore.getState().submit(VOUCHER)
    expect(ok).toBe(false)
    expect(useOperationStore.getState().error?.data.name).toBe('SERVER_ERROR')
  })

  it('el tipo de cambio se respeta 15 minutos', () => {
    expect(quoteExpiresAt(new Date(2026, 11, 2, 13, 0).toISOString())).toBe('13:15')
  })
})
