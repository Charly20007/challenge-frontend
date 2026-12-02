import { create } from 'zustand'
import { catalogService } from '@/services/catalog.service'
import { toAPIError } from '@/services/errors'
import { estimatedWaitTime } from '@/services/kambistaAccounts'
import { operationService } from '@/services/operation.service'
import type { APIError } from '@/types/api'
import type { Quote } from '@/types/exchange'
import type { Operation, OperationDetails, VoucherFile } from '@/types/operation'
import { useAccountsStore } from './accounts.store'

/** Minutos que se respeta el tipo de cambio cotizado. */
export const QUOTE_VALIDITY_MINUTES = 15

/** Datos de la transacción en curso a lo largo de los pasos, más el historial. */
interface OperationState {
  quote: Quote | null
  startedAt: string | null
  details: OperationDetails | null
  operation: Operation | null
  history: Operation[]
  submitting: boolean
  error: APIError | null
  start: (quote: Quote) => void
  setDetails: (details: OperationDetails) => void
  submit: (voucher: VoucherFile) => Promise<boolean>
  reset: () => void
  clearHistory: () => void
}

const initialDraft = { quote: null, startedAt: null, details: null, operation: null, submitting: false, error: null }

export const useOperationStore = create<OperationState>()((set, get) => ({
  ...initialDraft,
  history: [],

  start(quote) {
    set({ ...initialDraft, quote: { ...quote }, startedAt: new Date().toISOString() })
  },

  setDetails(details) {
    set({ details: { ...details } })
  },

  async submit(voucher) {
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
        voucher,
        estimatedTime: estimatedWaitTime(originBank.id),
      })
      if (!response.success) {
        set({ error: response })
        return false
      }
      set((state) => ({ operation: response.data, history: [response.data, ...state.history] }))
      return true
    } catch (error) {
      set({ error: toAPIError(error) })
      return false
    } finally {
      set({ submitting: false })
    }
  },

  reset() {
    set(initialDraft)
  },

  clearHistory() {
    set({ history: [] })
  },
}))

/** Hora hasta la que se respeta el tipo de cambio (HH:MM). */
export function quoteExpiresAt(startedAt: string | null): string {
  const base = startedAt ? new Date(startedAt) : new Date()
  const expires = new Date(base.getTime() + QUOTE_VALIDITY_MINUTES * 60_000)
  return `${String(expires.getHours()).padStart(2, '0')}:${String(expires.getMinutes()).padStart(2, '0')}`
}
