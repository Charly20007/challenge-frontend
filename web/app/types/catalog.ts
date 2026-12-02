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
