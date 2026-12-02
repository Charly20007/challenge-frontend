import { createPinia, setActivePinia } from 'pinia'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { useOperationStore } from '~/stores/operation'

describe('useOperationStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    vi.useFakeTimers()
  })
  afterEach(() => vi.useRealTimers())

  it('crea la operación con los datos del flujo', async () => {
    const store = useOperationStore()
    store.start({ originCurrency: 'USD', destinationCurrency: 'PEN', amount: 100, exchange: 344.8, rate: 3.448 })
    store.setDetails({
      originBankId: '1',
      sourceFundId: '1',
      destinationAccount: { bankId: '2', accountType: 'SAVINGS', accountNumber: '1234567890' },
    })
    expect(store.originBank?.alias).toBe('BCP')
    expect(store.destinationBank?.alias).toBe('Interbank')

    const promise = store.submit({ operationNumber: '12345', file: new File(['x'], 'voucher.png', { type: 'image/png' }) })
    await vi.runAllTimersAsync()
    expect(await promise).toBe(true)
    expect(store.operation).toMatchObject({ status: 'PENDING_VALIDATION', voucherName: 'voucher.png', operationNumber: '12345' })
    expect(store.operation?.id).toMatch(/^KB-/)
  })

  it('falla si faltan datos de la operación', async () => {
    const store = useOperationStore()
    const ok = await store.submit({ operationNumber: '1', file: new File(['x'], 'v.png') })
    expect(ok).toBe(false)
    expect(store.error?.data.name).toBe('SERVER_ERROR')
  })
})
