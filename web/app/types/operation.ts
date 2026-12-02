import type { Bank, BankAccount, SourceFund } from './catalog'
import type { Currency, Quote } from './exchange'

export interface OperationDetails {
  originBankId: string
  destinationAccountId: string
  sourceFundId: string
}

export interface VoucherInfo {
  name: string
  size: number
  type: string
}

export type OperationStatus = 'PENDING_VALIDATION'

export interface Operation {
  id: string
  createdAt: string
  status: OperationStatus
  quote: Quote
  originBank: Bank
  destinationBank: Bank
  sourceFund: SourceFund
  destinationAccount: BankAccount
  voucher: VoucherInfo
  estimatedTime: string
}

export interface KambistaAccount {
  bankId: string
  holder: string
  ruc: string
  accountType: string
  currency: Currency
  accountNumber: string
  cci: string
}
