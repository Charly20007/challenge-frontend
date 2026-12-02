import banks from '#mocks/bankAccounts.json'
import sourceFunds from '#mocks/sourceFunds.json'
import type { AccountType, Bank, SourceFund } from '~/types/catalog'

export const ACCOUNT_TYPES: { value: AccountType; label: string }[] = [
  { value: 'SAVINGS', label: 'Ahorros' },
  { value: 'CHECKING', label: 'Corriente' },
]

export const catalogService = {
  getBanks(): Bank[] {
    return banks as Bank[]
  },
  getSourceFunds(): SourceFund[] {
    return sourceFunds as SourceFund[]
  },
  findBank(id: string): Bank | undefined {
    return (banks as Bank[]).find((b) => b.id === id)
  },
  accountTypeLabel(type: AccountType): string {
    return ACCOUNT_TYPES.find((t) => t.value === type)?.label ?? type
  },
  findSourceFund(id: string): SourceFund | undefined {
    return (sourceFunds as SourceFund[]).find((s) => s.id === id)
  },
}
