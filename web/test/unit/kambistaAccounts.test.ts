import { describe, expect, it } from 'vitest'
import { estimatedWaitTime, findKambistaAccount } from '~/data/kambistaAccounts'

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

  it('estima 15 min para BCP, Interbank, BanBif y Pichincha; 1 día hábil para el resto', () => {
    expect(estimatedWaitTime('1')).toBe('15 min')
    expect(estimatedWaitTime('7')).toBe('15 min')
    expect(estimatedWaitTime('5')).toBe('1 día hábil')
  })
})
