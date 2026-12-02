import { create } from 'zustand'
import { catalogService } from '@/services/catalog.service'
import { toAPIError } from '@/services/errors'
import { operationService } from '@/services/operation.service'
import type { APIError } from '@/types/api'
import type { Quote } from '@/types/exchange'
import type { Operation, OperationDetails, VoucherFile } from '@/types/operation'
import { useAccountsStore } from './accounts.store'

/** Datos de la transacción en curso a lo largo de los pasos. */
interface OperationState {
  quote: Quote | null
  details: OperationDetails | null
  operation: Operation | null
  submitting: boolean
  error: APIError | null
  start: (quote: Quote) => void
  setDetails: (details: OperationDetails) => void
  submit: (voucher: { operationNumber: string; file: VoucherFile }) => Promise<boolean>
  reset: () => void
}

const initialState = { quote: null, details: null, operation: null, submitting: false, error: null }

export const useOperationStore = create<OperationState>()((set, get) => ({
  ...initialState,

  start(quote) {
    set({ ...initialState, quote: { ...quote } })
  },

  setDetails(details) {
    set({ details: { ...details } })
  },

  async submit({ operationNumber, file }) {
    const { quote, details } = get()
    const originBank = details && catalogService.findBank(details.originBankId)
    const sourceFund = details && catalogService.findSourceFund(details.sourceFundId)
    const destinationAccount = details && useAccountsStore.getState().accounts.find((a) => a.id === details.destinationAccountId)
    const destinationBank = destinationAccount && catalogService.findBank(destinationAccount.bankId)

    if (!quote || !originBank || !sourceFund || !destinationAccount || !destinationBank) {
      set({ error: toAPIError(null) })
      return false
    }

    set({ submitting: true, error: null })
    try {
      const response = await operationService.create({
        quote,
        originBank,
        sourceFund,
        destinationAccount,
        destinationBank,
        operationNumber,
        voucher: file,
      })
      if (!response.success) {
        set({ error: response })
        return false
      }
      set({ operation: response.data })
      return true
    } catch (error) {
      set({ error: toAPIError(error) })
      return false
    } finally {
      set({ submitting: false })
    }
  },

  reset() {
    set(initialState)
  },
}))
