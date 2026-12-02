import * as yup from 'yup'
import type { VoucherFile } from '@/types/operation'
import { DIGITS_PATTERN } from '@/utils/validation'

export const operationDetailsSchema = yup.object({
  originBankId: yup.string().required('Selecciona el banco desde el que transfieres'),
  sourceFundId: yup.string().required('Selecciona el origen de los fondos'),
  destinationAccountId: yup.string().required('Selecciona la cuenta donde recibirás tu dinero'),
})
export type OperationDetailsForm = yup.InferType<typeof operationDetailsSchema>

export const voucherSchema = yup.object({
  operationNumber: yup
    .string()
    .required('Ingresa el número de operación')
    .matches(DIGITS_PATTERN, 'Solo se permiten dígitos')
    .min(4, 'Debe tener al menos 4 dígitos'),
  voucher: yup.mixed<VoucherFile>().required('Adjunta el voucher de tu transferencia'),
})
export type VoucherForm = yup.InferType<typeof voucherSchema>
