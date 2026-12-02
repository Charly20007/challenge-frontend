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

export interface Coupon {
  code: string
  /** Mejora del tipo de cambio en soles por dólar. */
  rateImprovement: number
}

export interface Quote {
  originCurrency: Currency
  destinationCurrency: Currency
  amount: number
  exchange: number
  /** Tipo de cambio final (con cupón si aplica). */
  rate: number
  /** Tipo de cambio sin cupón. */
  baseRate: number
  couponCode: string | null
}
