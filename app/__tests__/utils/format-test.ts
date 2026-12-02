import {
  formatAmount,
  formatMoney,
  maskAccountNumber,
  maskDate,
  onlyDigits,
  parseAmount,
  sanitizeAmountInput,
} from '@/utils/format'

describe('format utils', () => {
  it('formatAmount agrega separador de miles y decimales', () => {
    expect(formatAmount(3448)).toBe('3,448.00')
    expect(formatAmount(1234567.891)).toBe('1,234,567.89')
    expect(formatAmount(Number.NaN)).toBe('0.00')
  })

  it('formatMoney antepone el símbolo', () => {
    expect(formatMoney(100, 'PEN')).toBe('S/ 100.00')
    expect(formatMoney(100, 'USD')).toBe('$ 100.00')
  })

  it('parseAmount convierte el texto ingresado', () => {
    expect(parseAmount('1,250.5')).toBe(1250.5)
    expect(parseAmount('abc')).toBe(0)
  })

  it.each([
    ['10a0', '100'],
    ['0012', '12'],
    ['12.345', '12.34'],
    ['.5', '0.5'],
  ])('sanitizeAmountInput(%s) -> %s', (raw, expected) => {
    expect(sanitizeAmountInput(raw)).toBe(expected)
  })

  it('maskDate aplica DD/MM/AAAA', () => {
    expect(maskDate('2')).toBe('2')
    expect(maskDate('2005')).toBe('20/05')
    expect(maskDate('20051995')).toBe('20/05/1995')
    expect(maskDate('20/05/1995123')).toBe('20/05/1995')
  })

  it('onlyDigits y maskAccountNumber', () => {
    expect(onlyDigits('98a7-65', 4)).toBe('9876')
    expect(maskAccountNumber('19312345678901')).toBe('******8901')
  })
})
