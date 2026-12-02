import { createPinia, setActivePinia } from 'pinia'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { useAccountsStore } from '~/stores/accounts'
import { quoteExpiresAt, useOperationStore } from '~/stores/operation'

const QUOTE = { originCurrency: 'USD', destinationCurrency: 'PEN', amount: 100, exchange: 343.3, rate: 3.433, baseRate: 3.422, couponCode: 'MICASA21' } as const

describe('useOperationStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    vi.useFakeTimers()
  })
  afterEach(() => vi.useRealTimers())

  it('crea la operación con la cuenta destino y la guarda en el historial', async () => {
    const account = useAccountsStore().add({ bankId: '5', accountType: 'SAVINGS', currency: 'PEN', accountNumber: '0001234444', alias: 'Sueldo' })
    const store = useOperationStore()
    store.start({ ...QUOTE })
    store.setDetails({ originBankId: '1', sourceFundId: '1', destinationAccountId: account.id })
    expect(store.originBank?.alias).toBe('BCP')
    expect(store.destinationBank?.alias).toBe('Scotiabank')

    const promise = store.submit(new File(['x'], 'constancia.pdf', { type: 'application/pdf' }))
    await vi.runAllTimersAsync()
    expect(await promise).toBe(true)
    expect(store.operation).toMatchObject({
      status: 'PENDING_VALIDATION',
      estimatedTime: '15 min',
      voucher: { name: 'constancia.pdf' },
      quote: { couponCode: 'MICASA21' },
    })
    expect(store.operation?.id).toMatch(/^KB-/)
    expect(store.history).toHaveLength(1)

    // El historial se conserva al empezar otra operación
    store.reset()
    expect(store.history).toHaveLength(1)
  })

  it('falla si faltan datos de la operación', async () => {
    const store = useOperationStore()
    const ok = await store.submit(new File(['x'], 'v.png'))
    expect(ok).toBe(false)
    expect(store.error?.data.name).toBe('SERVER_ERROR')
  })

  it('el tipo de cambio se respeta 15 minutos', () => {
    expect(quoteExpiresAt(new Date(2026, 11, 2, 13, 0).toISOString())).toBe('13:15')
  })
})
