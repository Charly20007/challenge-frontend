import type { DocumentType } from '@/types/auth'

export const NAME_PATTERN = /^[a-zA-ZáéíóúÁÉÍÓÚüÜñÑ]+(?: [a-zA-ZáéíóúÁÉÍÓÚüÜñÑ]+)*$/
export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
export const PHONE_PATTERN = /^\d{9}$/
export const DIGITS_PATTERN = /^\d+$/
export const DATE_PATTERN = /^(\d{2})\/(\d{2})\/(\d{4})$/

export const DOCUMENT_RULES: Record<DocumentType, { pattern: RegExp; message: string; maxLength: number }> = {
  DNI: { pattern: /^\d{8}$/, message: 'El DNI debe tener 8 dígitos', maxLength: 8 },
  CE: { pattern: /^\d{9}$/, message: 'El CE debe tener 9 dígitos', maxLength: 9 },
  PASAPORTE: {
    pattern: /^[a-zA-Z0-9]{8,15}$/,
    message: 'El pasaporte debe tener entre 8 y 15 caracteres alfanuméricos',
    maxLength: 15,
  },
}

/** Convierte "DD/MM/AAAA" a Date validando que la fecha exista. */
export function parseDisplayDate(value: string): Date | null {
  const match = DATE_PATTERN.exec(value)
  if (!match) return null
  const [, dd, mm, yyyy] = match
  const date = new Date(Number(yyyy), Number(mm) - 1, Number(dd))
  if (date.getFullYear() !== Number(yyyy) || date.getMonth() !== Number(mm) - 1 || date.getDate() !== Number(dd)) {
    return null
  }
  return date
}

export function getAge(birthDate: Date, today: Date = new Date()): number {
  let age = today.getFullYear() - birthDate.getFullYear()
  const monthDiff = today.getMonth() - birthDate.getMonth()
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) age--
  return age
}
