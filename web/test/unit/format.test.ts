import { describe, expect, it } from 'vitest'
import { formatAmount, formatMoney, maskAccountNumber, maskDate, onlyDigits, parseAmount, sanitizeAmountInput } from '~/utils/format'

describe('format', () => {
  it('formatAmount usa separador de miles y 2 decimales', () => {
    expect(formatAmount(3448)).toBe('3,448.00')
    expect(formatAmount(0.5)).toBe('0.50')
    expect(formatAmount(Number.NaN)).toBe('0.00')
  })

  it('formatMoney antepone el símbolo de la moneda', () => {
    expect(formatMoney(100, 'USD')).toBe('$ 100.00')
    expect(formatMoney(100, 'PEN')).toBe('S/ 100.00')
  })

  it('parseAmount interpreta lo que escribe el usuario', () => {
    expect(parseAmount('1,250.50')).toBe(1250.5)
    expect(parseAmount('')).toBe(0)
    expect(parseAmount('abc')).toBe(0)
  })

  it.each([
    ['1000', '1000'],
    ['10a0', '100'],
    ['0012', '12'],
    ['12.345', '12.34'],
    ['1.2.3', '1.23'],
    ['.5', '0.5'],
  ])('sanitizeAmountInput(%s) -> %s', (raw, expected) => {
    expect(sanitizeAmountInput(raw)).toBe(expected)
  })

  it('onlyDigits elimina caracteres y respeta el máximo', () => {
    expect(onlyDigits('98a7-65 4321', 9)).toBe('987654321')
  })

  it('maskDate aplica DD/MM/AAAA mientras se escribe', () => {
    expect(maskDate('2005')).toBe('20/05')
    expect(maskDate('20051995')).toBe('20/05/1995')
    expect(maskDate('20/05/19951')).toBe('20/05/1995')
  })

  it('maskAccountNumber muestra solo los últimos 4 dígitos', () => {
    expect(maskAccountNumber('0001234444')).toBe('******4444')
  })
})
