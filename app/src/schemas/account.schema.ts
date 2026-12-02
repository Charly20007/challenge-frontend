import * as yup from 'yup'
import type { AccountType } from '@/types/catalog'
import type { Currency } from '@/types/exchange'
import { DIGITS_PATTERN } from '@/utils/validation'

export const bankAccountSchema = yup.object({
  bankId: yup.string().required('Selecciona un banco'),
  accountType: yup.mixed<AccountType>().oneOf(['SAVINGS', 'CHECKING'], 'Selecciona el tipo de cuenta').required('Selecciona el tipo de cuenta'),
  currency: yup.mixed<Currency>().oneOf(['PEN', 'USD']).required('Selecciona la moneda'),
  accountNumber: yup
    .string()
    .required('Ingresa el número de cuenta')
    .matches(DIGITS_PATTERN, 'Solo se permiten dígitos')
    .min(10, 'El número de cuenta debe tener al menos 10 dígitos')
    .max(20, 'El número de cuenta debe tener como máximo 20 dígitos'),
  alias: yup.string().trim().max(30, 'Máximo 30 caracteres').default(''),
})
export type BankAccountForm = yup.InferType<typeof bankAccountSchema>
