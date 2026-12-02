import type { Currency } from './exchange'

export interface Bank {
  id: string
  name: string
  alias: string
}

export interface SourceFund {
  id: string
  name: string
}

export type AccountType = 'SAVINGS' | 'CHECKING'

export interface BankAccount {
  id: string
  bankId: string
  accountType: AccountType
  currency: Currency
  accountNumber: string
  alias: string
}
