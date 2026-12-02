import * as yup from 'yup'
import type { DocumentType } from '@/types/auth'
import {
  DOCUMENT_RULES,
  EMAIL_PATTERN,
  getAge,
  NAME_PATTERN,
  parseDisplayDate,
  PHONE_PATTERN,
} from '@/utils/validation'

export const loginSchema = yup.object({
  email: yup.string().trim().required('Ingresa tu correo').matches(EMAIL_PATTERN, 'Ingresa un correo electrónico válido'),
  password: yup.string().required('Ingresa tu contraseña'),
  remember: yup.boolean().default(false),
})
export type LoginForm = yup.InferType<typeof loginSchema>

export const credentialsSchema = yup.object({
  email: yup.string().trim().required('Ingresa tu correo').matches(EMAIL_PATTERN, 'Ingresa un correo electrónico válido'),
  password: yup
    .string()
    .required('Crea una contraseña')
    .min(8, 'La contraseña debe tener al menos 8 caracteres')
    .matches(/[A-Za-z]/, 'Debe incluir letras y números')
    .matches(/\d/, 'Debe incluir letras y números'),
  confirmPassword: yup
    .string()
    .required('Confirma tu contraseña')
    .oneOf([yup.ref('password')], 'Las contraseñas no coinciden'),
})
export type CredentialsForm = yup.InferType<typeof credentialsSchema>

export const buildPersonalDataSchema = (today: Date = new Date()) =>
  yup.object({
    fullName: yup
      .string()
      .trim()
      .required('Ingresa tus nombres y apellidos')
      .matches(NAME_PATTERN, 'Solo se permiten letras, sin números ni caracteres especiales')
      .test('full-name', 'Ingresa tus nombres y apellidos', (value) => value.trim().split(/\s+/).length >= 2),
    documentType: yup
      .mixed<DocumentType>()
      .oneOf(['DNI', 'CE', 'PASAPORTE'], 'Selecciona el tipo de documento')
      .required('Selecciona el tipo de documento'),
    documentNumber: yup
      .string()
      .required('Ingresa tu número de documento')
      .test('document', function (value) {
        const rule = DOCUMENT_RULES[this.parent.documentType as DocumentType]
        if (!rule) return true
        return rule.pattern.test(value) || this.createError({ message: rule.message })
      }),
    phone: yup.string().required('Ingresa tu celular').matches(PHONE_PATTERN, 'El celular debe tener 9 dígitos'),
    birthDate: yup
      .string()
      .required('Ingresa tu fecha de nacimiento')
      .test('date', 'Ingresa una fecha válida (DD/MM/AAAA)', (value) => {
        const date = parseDisplayDate(value)
        return !!date && getAge(date, today) <= 120 && date <= today
      })
      .test('adult', 'Debes ser mayor de edad para registrarte', (value) => {
        const date = parseDisplayDate(value)
        return !date || getAge(date, today) >= 18
      }),
    previousExchangePlace: yup.string().default(''),
    acceptTerms: yup.boolean().oneOf([true], 'Debes aceptar los términos y condiciones').required(),
    acceptDataPolicy: yup.boolean().oneOf([true], 'Debes aceptar la política de tratamiento de datos').required(),
  })
export type PersonalDataForm = yup.InferType<ReturnType<typeof buildPersonalDataSchema>>
