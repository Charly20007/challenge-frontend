import { describe, expect, it } from 'vitest'
import { findKambistaAccount } from '~/data/kambistaAccounts'

describe('findKambistaAccount', () => {
  it('usa la cuenta del mismo banco si existe', () => {
    const { account, interbank } = findKambistaAccount('1', 'USD')
    expect(interbank).toBe(false)
    expect(account).toMatchObject({ bankId: '1', currency: 'USD' })
  })

  it('usa CCI de Interbank para otros bancos', () => {
    const { account, interbank } = findKambistaAccount('5', 'PEN')
    expect(interbank).toBe(true)
    expect(account).toMatchObject({ bankId: '2', currency: 'PEN' })
  })
})
