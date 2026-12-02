import { useAccountsStore } from '@/store/accounts.store'
import { useOperationStore } from '@/store/operation.store'

describe('useOperationStore', () => {
  beforeEach(() => {
    jest.useFakeTimers()
    useOperationStore.getState().reset()
    useAccountsStore.getState().reset()
  })
  afterEach(() => jest.useRealTimers())

  it('crea la operación con la cuenta de destino registrada', async () => {
    const account = useAccountsStore
      .getState()
      .add({ bankId: '2', accountType: 'SAVINGS', currency: 'PEN', accountNumber: '2003001234567', alias: '' })

    const store = useOperationStore.getState()
    store.start({ originCurrency: 'USD', destinationCurrency: 'PEN', amount: 100, exchange: 344.8, rate: 3.448 })
    store.setDetails({ originBankId: '1', sourceFundId: '1', destinationAccountId: account.id })

    const promise = useOperationStore.getState().submit({
      operationNumber: '12345',
      file: { uri: 'file://voucher.png', name: 'voucher.png', mimeType: 'image/png', size: 1000 },
    })
    await jest.runAllTimersAsync()

    expect(await promise).toBe(true)
    const { operation } = useOperationStore.getState()
    expect(operation).toMatchObject({
      status: 'PENDING_VALIDATION',
      operationNumber: '12345',
      originBank: { alias: 'BCP' },
      destinationBank: { alias: 'Interbank' },
      sourceFund: { name: 'Ahorros' },
    })
    expect(operation?.id).toMatch(/^KB-/)
  })

  it('falla si faltan datos', async () => {
    const ok = await useOperationStore.getState().submit({
      operationNumber: '1',
      file: { uri: '', name: 'v.png', mimeType: 'image/png', size: 1 },
    })
    expect(ok).toBe(false)
    expect(useOperationStore.getState().error?.data.name).toBe('SERVER_ERROR')
  })
})
