import type { Bank, BankAccount, SourceFund } from './catalog'
import type { Currency, Quote } from './exchange'

export interface OperationDetails {
  originBankId: string
  destinationAccountId: string
  sourceFundId: string
}

export interface VoucherFile {
  uri: string
  name: string
  mimeType: string
  size: number
}

export interface Operation {
  id: string
  createdAt: string
  status: 'PENDING_VALIDATION'
  quote: Quote
  originBank: Bank
  sourceFund: SourceFund
  destinationAccount: BankAccount
  destinationBank: Bank
  voucher: VoucherFile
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
