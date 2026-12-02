export type Currency = 'PEN' | 'USD'

/** Respuesta de GET /exchange/kambista/current */
export interface ExchangeRate {
  bid: number
  ask: number
  date: string
  created: string
}

/** Respuesta de GET /exchange/calculates */
export interface ExchangeCalculation {
  rate: number
  exchange: number
  tc: { bid: number; ask: number }
  data: { operate: boolean; msg: string }
  savings: { amount: string; currency: string }
}

export interface Quote {
  originCurrency: Currency
  destinationCurrency: Currency
  amount: number
  exchange: number
  rate: number
}
