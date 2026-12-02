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

const NAME_MESSAGE = 'Solo se permiten letras, sin números ni caracteres especiales'

export const loginSchema = yup.object({
  email: yup.string().trim().required('Ingresa tu correo').matches(EMAIL_PATTERN, 'Ingresa un correo electrónico válido'),
  password: yup.string().required('Ingresa tu contraseña'),
})
export type LoginForm = yup.InferType<typeof loginSchema>

export const buildRegisterSchema = (today: Date = new Date()) =>
  yup.object({
    firstName: yup.string().trim().required('Ingresa tus nombres').matches(NAME_PATTERN, NAME_MESSAGE),
    lastName: yup.string().trim().required('Ingresa tus apellidos').matches(NAME_PATTERN, NAME_MESSAGE),
    documentType: yup.mixed<DocumentType>().oneOf(['DNI', 'CE', 'PASAPORTE']).required(),
    documentNumber: yup
      .string()
      .required('Ingresa tu número de documento')
      .test('document', function (value) {
        const rule = DOCUMENT_RULES[this.parent.documentType as DocumentType]
        return rule.pattern.test(value) || this.createError({ message: rule.message })
      }),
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
    phone: yup.string().required('Ingresa tu celular').matches(PHONE_PATTERN, 'El celular debe tener 9 dígitos'),
    email: yup.string().trim().required('Ingresa tu correo').matches(EMAIL_PATTERN, 'Ingresa un correo electrónico válido'),
    password: yup
      .string()
      .required('Crea una contraseña')
      .min(8, 'La contraseña debe tener al menos 8 caracteres')
      .matches(/[A-Za-z]/, 'Debe incluir letras y números')
      .matches(/\d/, 'Debe incluir letras y números'),
    acceptTerms: yup.boolean().oneOf([true], 'Debes aceptar los términos y condiciones').required(),
  })
export type RegisterForm = yup.InferType<ReturnType<typeof buildRegisterSchema>>
