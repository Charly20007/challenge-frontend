import type { Currency } from '~/types/exchange'
import type { KambistaAccount } from '~/types/operation'

/** Cuentas de Kambista para recibir transferencias (datos de demostración del Figma). */
const HOLDER = 'Kambista SAC'
const RUC = '20601708141'

export const KAMBISTA_ACCOUNTS: KambistaAccount[] = [
  { bankId: '1', holder: HOLDER, ruc: RUC, accountType: 'Corriente', currency: 'PEN', accountNumber: '1931000000001', cci: '00219300100000000111' },
  { bankId: '1', holder: HOLDER, ruc: RUC, accountType: 'Corriente', currency: 'USD', accountNumber: '1931000000002', cci: '00219300100000000212' },
  { bankId: '2', holder: HOLDER, ruc: RUC, accountType: 'Corriente', currency: 'PEN', accountNumber: '2010100000000', cci: '00320001010000000031' },
  { bankId: '2', holder: HOLDER, ruc: RUC, accountType: 'Corriente', currency: 'USD', accountNumber: '2010100000001', cci: '00320001010000000132' },
]

/** Cuenta en el mismo banco si existe; si no, transferencia interbancaria vía CCI a Interbank. */
export function findKambistaAccount(bankId: string, currency: Currency): { account: KambistaAccount; interbank: boolean } {
  const sameBank = KAMBISTA_ACCOUNTS.find((a) => a.bankId === bankId && a.currency === currency)
  if (sameBank) return { account: sameBank, interbank: false }
  const fallback = KAMBISTA_ACCOUNTS.find((a) => a.bankId === '2' && a.currency === currency)!
  return { account: fallback, interbank: true }
}

/** Bancos con validación en 15 minutos (resto: 1 día hábil). */
const FAST_BANKS = ['1', '2', '4', '7']

export function estimatedWaitTime(bankId: string): string {
  return FAST_BANKS.includes(bankId) ? '15 min' : '1 día hábil'
}
