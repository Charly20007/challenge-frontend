import { defineStore } from 'pinia'
import { estimatedWaitTime } from '~/data/kambistaAccounts'
import { catalogService } from '~/services/catalog.service'
import { toAPIError } from '~/services/errors'
import { operationService } from '~/services/operation.service'
import type { APIError } from '~/types/api'
import type { Quote } from '~/types/exchange'
import type { Operation, OperationDetails } from '~/types/operation'

/** Minutos que se respeta el tipo de cambio cotizado. */
export const QUOTE_VALIDITY_MINUTES = 15

/** Hora hasta la que se respeta el tipo de cambio (HH:MM). */
export function quoteExpiresAt(startedAt: string | null): string {
  const base = startedAt ? new Date(startedAt) : new Date()
  const expires = new Date(base.getTime() + QUOTE_VALIDITY_MINUTES * 60_000)
  return `${String(expires.getHours()).padStart(2, '0')}:${String(expires.getMinutes()).padStart(2, '0')}`
}

/** Estado de la operación en curso (borrador) y el historial de operaciones. */
export const useOperationStore = defineStore('operation', () => {
  const accounts = useAccountsStore()

  const quote = ref<Quote | null>(null)
  const startedAt = ref<string | null>(null)
  const details = ref<OperationDetails | null>(null)
  const operation = ref<Operation | null>(null)
  const history = ref<Operation[]>([])
  const submitting = ref(false)
  const error = ref<APIError | null>(null)

  const originBank = computed(() => (details.value ? catalogService.findBank(details.value.originBankId) : undefined))
  const destinationAccount = computed(() => (details.value ? accounts.find(details.value.destinationAccountId) : undefined))
  const destinationBank = computed(() =>
    destinationAccount.value ? catalogService.findBank(destinationAccount.value.bankId) : undefined,
  )
  const sourceFund = computed(() => (details.value ? catalogService.findSourceFund(details.value.sourceFundId) : undefined))

  function start(newQuote: Quote) {
    quote.value = { ...newQuote }
    startedAt.value = new Date().toISOString()
    details.value = null
    operation.value = null
    error.value = null
  }

  function setDetails(value: OperationDetails) {
    details.value = { ...value }
  }

  async function submit(file: File): Promise<boolean> {
    if (!quote.value || !originBank.value || !destinationAccount.value || !destinationBank.value || !sourceFund.value) {
      error.value = toAPIError(null)
      return false
    }
    submitting.value = true
    error.value = null
    try {
      const response = await operationService.create({
        quote: quote.value,
        originBank: originBank.value,
        destinationBank: destinationBank.value,
        sourceFund: sourceFund.value,
        destinationAccount: destinationAccount.value,
        voucher: { name: file.name, size: file.size, type: file.type },
        estimatedTime: estimatedWaitTime(originBank.value.id),
      })
      if (!response.success) {
        error.value = response
        return false
      }
      operation.value = response.data
      history.value = [response.data, ...history.value]
      return true
    } catch (e) {
      error.value = toAPIError(e)
      return false
    } finally {
      submitting.value = false
    }
  }

  function reset() {
    quote.value = null
    startedAt.value = null
    details.value = null
    operation.value = null
    error.value = null
  }

  function clearHistory() {
    history.value = []
  }

  return {
    quote,
    startedAt,
    details,
    operation,
    history,
    submitting,
    error,
    originBank,
    destinationAccount,
    destinationBank,
    sourceFund,
    start,
    setDetails,
    submit,
    reset,
    clearHistory,
  }
})
