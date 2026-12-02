import banks from '@mocks/bankAccounts.json'
import sourceFunds from '@mocks/sourceFunds.json'
import type { AccountType, Bank, SourceFund } from '@/types/catalog'

export const ACCOUNT_TYPES: { value: AccountType; label: string }[] = [
  { value: 'SAVINGS', label: 'Ahorros' },
  { value: 'CHECKING', label: 'Corriente' },
]

export const catalogService = {
  getBanks: (): Bank[] => banks as Bank[],
  getSourceFunds: (): SourceFund[] => sourceFunds as SourceFund[],
  findBank: (id: string): Bank | undefined => (banks as Bank[]).find((b) => b.id === id),
  findSourceFund: (id: string): SourceFund | undefined => (sourceFunds as SourceFund[]).find((s) => s.id === id),
  accountTypeLabel: (type: AccountType): string => ACCOUNT_TYPES.find((t) => t.value === type)?.label ?? type,
}
