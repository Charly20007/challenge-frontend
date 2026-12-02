import { bankAccountSchema } from '@/schemas/account.schema'

const valid = { bankId: '1', accountType: 'SAVINGS', currency: 'PEN', accountNumber: '19312345678901', alias: '' }

describe('bankAccountSchema', () => {
  it('acepta una cuenta válida', async () => {
    await expect(bankAccountSchema.isValid(valid)).resolves.toBe(true)
  })

  it('el número de cuenta solo admite dígitos', async () => {
    await expect(bankAccountSchema.validateAt('accountNumber', { ...valid, accountNumber: '193-123456789' })).rejects.toThrow(
      'Solo se permiten dígitos',
    )
  })

  it('requiere banco y longitud mínima', async () => {
    await expect(bankAccountSchema.validateAt('bankId', { ...valid, bankId: '' })).rejects.toThrow('Selecciona un banco')
    await expect(bankAccountSchema.validateAt('accountNumber', { ...valid, accountNumber: '123' })).rejects.toThrow(/al menos 10/)
  })
})
