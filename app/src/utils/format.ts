import type { Currency } from '@/types/exchange'

export const CURRENCY_SYMBOL: Record<Currency, string> = { PEN: 'S/', USD: '$' }
export const CURRENCY_LABEL: Record<Currency, string> = { PEN: 'Soles', USD: 'Dólares' }

/** Formato "1,234.56" sin depender de Intl (Hermes en Android tiene soporte parcial). */
export function formatAmount(value: number, decimals = 2): string {
  if (!Number.isFinite(value)) return (0).toFixed(decimals)
  const [integer = '0', fraction] = Math.abs(value).toFixed(decimals).split('.')
  const withThousands = integer.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
  return `${value < 0 ? '-' : ''}${withThousands}${fraction ? `.${fraction}` : ''}`
}

export function formatMoney(value: number, currency: Currency): string {
  return `${CURRENCY_SYMBOL[currency]} ${formatAmount(value)}`
}

export function formatRate(value: number): string {
  return value.toFixed(3)
}

export function parseAmount(raw: string): number {
  const clean = raw.replace(/,/g, '').trim()
  if (clean === '' || !/^\d*\.?\d*$/.test(clean)) return 0
  const value = Number.parseFloat(clean)
  return Number.isFinite(value) ? value : 0
}

/** Restringe lo que se puede escribir a un monto con máximo 2 decimales. */
export function sanitizeAmountInput(raw: string): string {
  const onlyValid = raw.replace(/[^\d.]/g, '')
  const [integer = '', ...rest] = onlyValid.split('.')
  if (rest.length === 0) return integer.replace(/^0+(?=\d)/, '')
  return `${integer.replace(/^0+(?=\d)/, '') || '0'}.${rest.join('').slice(0, 2)}`
}

export function onlyDigits(raw: string, maxLength?: number): string {
  const digits = raw.replace(/\D/g, '')
  return maxLength ? digits.slice(0, maxLength) : digits
}

/** Aplica la máscara DD/MM/AAAA mientras se escribe. */
export function maskDate(raw: string): string {
  const digits = onlyDigits(raw, 8)
  if (digits.length <= 2) return digits
  if (digits.length <= 4) return `${digits.slice(0, 2)}/${digits.slice(2)}`
  return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`
}

export function formatDateTime(iso: string): string {
  const date = new Date(iso)
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${pad(date.getDate())}/${pad(date.getMonth() + 1)}/${date.getFullYear()} ${pad(date.getHours())}:${pad(date.getMinutes())}`
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

/** Oculta parte del número de cuenta: ******7890 */
export function maskAccountNumber(value: string): string {
  return value.length <= 4 ? value : `******${value.slice(-4)}`
}
