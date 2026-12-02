import type { Currency, ExchangeCalculation, ExchangeRate } from '~/types/exchange'

export const exchangeService = {
  getCurrentRate(): Promise<ExchangeRate> {
    return $fetch<ExchangeRate>('/api/exchange/current')
  },

  calculate(
    originCurrency: Currency,
    destinationCurrency: Currency,
    amount: number,
    signal?: AbortSignal,
  ): Promise<ExchangeCalculation> {
    return $fetch<ExchangeCalculation>('/api/exchange/calculate', {
      query: { originCurrency, destinationCurrency, amount },
      signal,
    })
  },
}
