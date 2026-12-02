import type { Currency } from '@/types/exchange'
import type { KambistaAccount } from '@/types/operation'

/** Cuentas de Kambista para recibir transferencias (datos ficticios de demostración). */
const HOLDER = 'Kambista S.A.C.'

export const KAMBISTA_ACCOUNTS: KambistaAccount[] = [
  { bankId: '1', holder: HOLDER, currency: 'PEN', accountNumber: '193-0000000-0-01', cci: '002-193-000000000001-11' },
  { bankId: '1', holder: HOLDER, currency: 'USD', accountNumber: '193-0000000-1-02', cci: '002-193-000000000102-12' },
  { bankId: '2', holder: HOLDER, currency: 'PEN', accountNumber: '200-0000000001', cci: '003-200-000000000001-31' },
  { bankId: '2', holder: HOLDER, currency: 'USD', accountNumber: '200-0000000002', cci: '003-200-000000000002-32' },
]

/** Cuenta en el mismo banco si existe; si no, transferencia interbancaria vía CCI a Interbank. */
export function findKambistaAccount(bankId: string, currency: Currency) {
  const sameBank = KAMBISTA_ACCOUNTS.find((a) => a.bankId === bankId && a.currency === currency)
  if (sameBank) return { account: sameBank, interbank: false }
  const fallback = KAMBISTA_ACCOUNTS.find((a) => a.bankId === '2' && a.currency === currency)!
  return { account: fallback, interbank: true }
}
