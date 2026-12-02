import { create } from 'zustand'
import type { BankAccount } from '@/types/catalog'
import type { Currency } from '@/types/exchange'

interface AccountsState {
  accounts: BankAccount[]
  add: (account: Omit<BankAccount, 'id'>) => BankAccount
  remove: (id: string) => void
  reset: () => void
}

let sequence = 0

export const useAccountsStore = create<AccountsState>()((set) => ({
  accounts: [],
  add(account) {
    const created: BankAccount = { ...account, id: `ACC-${Date.now()}-${++sequence}` }
    set((state) => ({ accounts: [...state.accounts, created] }))
    return created
  },
  remove(id) {
    set((state) => ({ accounts: state.accounts.filter((a) => a.id !== id) }))
  },
  reset() {
    set({ accounts: [] })
  },
}))

export const selectAccountsByCurrency = (currency: Currency) => (s: AccountsState) =>
  s.accounts.filter((a) => a.currency === currency)
