import type { KambistaAccount } from '~/types/operation'

/**
 * Cuentas de destino de Kambista para recibir las transferencias.
 * Datos ficticios de demostración (el reto no provee estas cuentas).
 */
const HOLDER = 'Kambista S.A.C.'

export const KAMBISTA_ACCOUNTS: KambistaAccount[] = [
  { bankId: '1', holder: HOLDER, currency: 'PEN', accountNumber: '193-0000000-0-01', cci: '002-193-000000000001-11' },
  { bankId: '1', holder: HOLDER, currency: 'USD', accountNumber: '193-0000000-1-02', cci: '002-193-000000000102-12' },
  { bankId: '2', holder: HOLDER, currency: 'PEN', accountNumber: '200-0000000001', cci: '003-200-000000000001-31' },
  { bankId: '2', holder: HOLDER, currency: 'USD', accountNumber: '200-0000000002', cci: '003-200-000000000002-32' },
]

/**
 * Devuelve la cuenta de Kambista para el banco elegido. Si Kambista no tiene
 * cuenta en ese banco, el usuario transfiere vía CCI a la cuenta de Interbank.
 */
export function findKambistaAccount(bankId: string, currency: 'PEN' | 'USD'): {
  account: KambistaAccount
  interbank: boolean
} {
  const sameBank = KAMBISTA_ACCOUNTS.find((a) => a.bankId === bankId && a.currency === currency)
  if (sameBank) return { account: sameBank, interbank: false }
  const fallback = KAMBISTA_ACCOUNTS.find((a) => a.bankId === '2' && a.currency === currency)!
  return { account: fallback, interbank: true }
}
