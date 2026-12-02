import { defineStore } from 'pinia'
import { catalogService } from '~/services/catalog.service'
import { toAPIError } from '~/services/errors'
import { operationService } from '~/services/operation.service'
import type { APIError } from '~/types/api'
import type { Quote } from '~/types/exchange'
import type { Operation, OperationDetails, Voucher } from '~/types/operation'

/** Estado de la operación en curso (borrador) a lo largo de los pasos. */
export const useOperationStore = defineStore('operation', () => {
  const quote = ref<Quote | null>(null)
  const details = ref<OperationDetails | null>(null)
  const operation = ref<Operation | null>(null)
  const submitting = ref(false)
  const error = ref<APIError | null>(null)

  const originBank = computed(() => (details.value ? catalogService.findBank(details.value.originBankId) : undefined))
  const destinationBank = computed(() =>
    details.value ? catalogService.findBank(details.value.destinationAccount.bankId) : undefined,
  )
  const sourceFund = computed(() =>
    details.value ? catalogService.findSourceFund(details.value.sourceFundId) : undefined,
  )

  function start(newQuote: Quote) {
    quote.value = { ...newQuote }
    details.value = null
    operation.value = null
    error.value = null
  }

  function setDetails(value: OperationDetails) {
    details.value = structuredClone(value)
  }

  async function submit(voucher: Voucher): Promise<boolean> {
    if (!quote.value || !details.value || !originBank.value || !destinationBank.value || !sourceFund.value) {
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
        destinationAccount: details.value.destinationAccount,
        operationNumber: voucher.operationNumber,
        voucherName: voucher.file.name,
      })
      if (!response.success) {
        error.value = response
        return false
      }
      operation.value = response.data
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
    details.value = null
    operation.value = null
    error.value = null
  }

  return {
    quote,
    details,
    operation,
    submitting,
    error,
    originBank,
    destinationBank,
    sourceFund,
    start,
    setDetails,
    submit,
    reset,
  }
})
