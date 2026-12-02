import type { AccountType, Bank, SourceFund } from './catalog'
import type { Quote } from './exchange'

export interface DestinationAccount {
  bankId: string
  accountType: AccountType
  accountNumber: string
}

export interface OperationDetails {
  originBankId: string
  sourceFundId: string
  destinationAccount: DestinationAccount
}

export interface Voucher {
  operationNumber: string
  file: File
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
  destinationAccount: DestinationAccount
  operationNumber: string
  voucherName: string
}

export interface KambistaAccount {
  bankId: string
  holder: string
  currency: 'PEN' | 'USD'
  accountNumber: string
  cci: string
}
