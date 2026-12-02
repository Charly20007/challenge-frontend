import type { DocumentType } from '~/types/auth'

/**
 * Un validador devuelve `null` si el valor es correcto o el mensaje de error.
 * Son funciones puras para poder reutilizarlas y testearlas fácilmente.
 */
export type Validator<V = string> = (value: V) => string | null

export const DOCUMENT_RULES: Record<DocumentType, { pattern: RegExp; message: string; maxLength: number }> = {
  DNI: { pattern: /^\d{8}$/, message: 'El DNI debe tener 8 dígitos', maxLength: 8 },
  CE: { pattern: /^\d{9}$/, message: 'El CE debe tener 9 dígitos', maxLength: 9 },
  PASAPORTE: {
    pattern: /^[a-zA-Z0-9]{8,15}$/,
    message: 'El pasaporte debe tener entre 8 y 15 caracteres alfanuméricos',
    maxLength: 15,
  },
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
// Letras (incluye tildes y ñ) separadas por espacios simples
const NAME_PATTERN = /^[a-zA-ZáéíóúÁÉÍÓÚüÜñÑ]+(?: [a-zA-ZáéíóúÁÉÍÓÚüÜñÑ]+)*$/
const PHONE_PATTERN = /^\d{9}$/
const DIGITS_PATTERN = /^\d+$/

export const required =
  (message = 'Este campo es obligatorio'): Validator<unknown> =>
  (value) => {
    if (value === null || value === undefined) return message
    if (typeof value === 'string' && value.trim() === '') return message
    if (typeof value === 'boolean' && !value) return message
    return null
  }

export const isEmail: Validator = (value) =>
  EMAIL_PATTERN.test(value.trim()) ? null : 'Ingresa un correo electrónico válido'

export const isName: Validator = (value) =>
  NAME_PATTERN.test(value.trim()) ? null : 'Solo se permiten letras, sin números ni caracteres especiales'

export const isPhone: Validator = (value) =>
  PHONE_PATTERN.test(value) ? null : 'El celular debe tener 9 dígitos'

export const isDigits: Validator = (value) =>
  DIGITS_PATTERN.test(value) ? null : 'Solo se permiten dígitos'

export const minLength =
  (min: number, message?: string): Validator =>
  (value) =>
    value.length >= min ? null : (message ?? `Debe tener al menos ${min} caracteres`)

export const isDocument =
  (getType: () => DocumentType): Validator =>
  (value) => {
    const rule = DOCUMENT_RULES[getType()]
    return rule.pattern.test(value) ? null : rule.message
  }

/** Convierte "DD/MM/AAAA" (o "AAAA-MM-DD") en [año, mes, día] validando que la fecha exista. */
function parseDate(value: string): [number, number, number] | null {
  const display = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value)
  const iso = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value)
  const parts = display ? [display[3], display[2], display[1]] : iso ? [iso[1], iso[2], iso[3]] : null
  if (!parts) return null
  const [year, month, day] = parts.map(Number) as [number, number, number]
  const date = new Date(year, month - 1, day)
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) return null
  return [year, month, day]
}

/** Calcula la edad cumplida a partir de una fecha `DD/MM/AAAA` o `AAAA-MM-DD`. */
export function getAge(birthDate: string, today: Date = new Date()): number {
  const parsed = parseDate(birthDate)
  if (!parsed) return Number.NaN
  const [year, month, day] = parsed
  let age = today.getFullYear() - year
  const monthDiff = today.getMonth() + 1 - month
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < day)) age--
  return age
}

export const isAdult =
  (today: Date = new Date()): Validator =>
  (value) => {
    const age = getAge(value, today)
    if (Number.isNaN(age)) return 'Ingresa una fecha válida'
    if (age > 120) return 'Ingresa una fecha válida'
    return age >= 18 ? null : 'Debes ser mayor de edad para registrarte'
  }

/** Nombre y apellido: al menos dos palabras. */
export const isFullName: Validator = (value) =>
  value.trim().split(/\s+/).length >= 2 ? null : 'Ingresa tus nombres y apellidos'

export const isPassword: Validator = (value) => {
  if (value.length < 8) return 'La contraseña debe tener al menos 8 caracteres'
  if (!/[A-Za-z]/.test(value) || !/\d/.test(value)) return 'Debe incluir letras y números'
  return null
}

/** Ejecuta los validadores en orden y devuelve el primer error. */
export function runValidators<V>(value: V, validators: Validator<V>[]): string | null {
  for (const validate of validators) {
    const error = validate(value)
    if (error) return error
  }
  return null
}
