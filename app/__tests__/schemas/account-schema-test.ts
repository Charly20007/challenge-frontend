import { bankAccountSchema } from '@/schemas/account.schema'

const valid = { accountType: 'SAVINGS', bankId: '5', currency: 'PEN', accountNumber: '0001234444', alias: 'Sueldo', isOwner: true }

describe('bankAccountSchema', () => {
  it('acepta una cuenta válida', async () => {
    await expect(bankAccountSchema.isValid(valid)).resolves.toBe(true)
  })

  it('el número de cuenta solo admite dígitos', async () => {
    await expect(bankAccountSchema.validateAt('accountNumber', { ...valid, accountNumber: '193-123456789' })).rejects.toThrow(
      'Solo se permiten dígitos',
    )
  })

  it('requiere entidad financiera, longitud mínima y declarar que la cuenta es propia', async () => {
    await expect(bankAccountSchema.validateAt('bankId', { ...valid, bankId: '' })).rejects.toThrow('Selecciona la entidad financiera')
    await expect(bankAccountSchema.validateAt('accountNumber', { ...valid, accountNumber: '123' })).rejects.toThrow(/al menos 10/)
    await expect(bankAccountSchema.validateAt('isOwner', { ...valid, isOwner: false })).rejects.toThrow('Debes declarar que la cuenta es tuya')
  })
})
