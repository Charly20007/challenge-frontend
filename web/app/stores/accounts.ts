import { defineStore } from 'pinia'
import type { BankAccount } from '~/types/catalog'
import type { Currency } from '~/types/exchange'

/** Cuentas bancarias del usuario donde recibe su dinero. */
export const useAccountsStore = defineStore('accounts', () => {
  const accounts = ref<BankAccount[]>([])
  let sequence = 0

  function add(account: Omit<BankAccount, 'id'>): BankAccount {
    const created: BankAccount = { ...account, id: `ACC-${Date.now()}-${++sequence}` }
    accounts.value = [...accounts.value, created]
    return created
  }

  function remove(id: string) {
    accounts.value = accounts.value.filter((a) => a.id !== id)
  }

  function byCurrency(currency: Currency) {
    return accounts.value.filter((a) => a.currency === currency)
  }

  function find(id: string) {
    return accounts.value.find((a) => a.id === id)
  }

  function reset() {
    accounts.value = []
  }

  return { accounts, add, remove, byCurrency, find, reset }
})
