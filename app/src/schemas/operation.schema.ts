import * as yup from 'yup'
import type { VoucherFile } from '@/types/operation'

export const operationDetailsSchema = yup.object({
  originBankId: yup.string().required('Selecciona el banco desde el que transfieres'),
  destinationAccountId: yup.string().required('Selecciona la cuenta donde recibirás tu dinero'),
  sourceFundId: yup.string().required('Selecciona el origen de los fondos'),
})
export type OperationDetailsForm = yup.InferType<typeof operationDetailsSchema>

export const voucherSchema = yup.object({
  voucher: yup.mixed<VoucherFile>().required('Adjunta la constancia de tu transferencia'),
})
export type VoucherForm = yup.InferType<typeof voucherSchema>
