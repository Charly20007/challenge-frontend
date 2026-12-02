import type { Currency, ExchangeCalculation, ExchangeRate } from '@/types/exchange'
import { http } from './http'

export const exchangeService = {
  async getCurrentRate(): Promise<ExchangeRate> {
    const { data } = await http.get<ExchangeRate>('/exchange/kambista/current')
    return data
  },

  async calculate(
    originCurrency: Currency,
    destinationCurrency: Currency,
    amount: number,
    signal?: AbortSignal,
  ): Promise<ExchangeCalculation> {
    const { data } = await http.get<ExchangeCalculation>('/exchange/calculates', {
      params: { originCurrency, destinationCurrency, amount, active: 'S' },
      signal,
    })
    return data
  },
}
