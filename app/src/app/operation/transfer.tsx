import { Redirect, router } from 'expo-router'
import { Text, View } from 'react-native'
import { CopyRow } from '@/components/operation/CopyRow'
import { OperationStepper } from '@/components/operation/OperationStepper'
import { AlertBanner, Button, Header, Screen } from '@/components/ui'
import { catalogService } from '@/services/catalog.service'
import { findKambistaAccount } from '@/services/kambistaAccounts'
import { useOperationStore } from '@/store/operation.store'
import { formatMoney } from '@/utils/format'

export default function OperationTransferScreen() {
  const quote = useOperationStore((s) => s.quote)
  const details = useOperationStore((s) => s.details)

  if (!quote || !details) return <Redirect href="/" />

  const originBank = catalogService.findBank(details.originBankId)
  const { account, interbank } = findKambistaAccount(details.originBankId, quote.originCurrency)
  const targetBank = interbank ? 'Interbank' : originBank?.alias

  return (
    <Screen
      edges={['top', 'bottom']}
      footer={<Button title="Ya realicé la transferencia" onPress={() => router.push('/operation/voucher')} testID="transfer-done" />}
    >
      <Header title="Transfiere a Kambista" subtitle={`Desde tu banca por internet de ${originBank?.name}, transfiere el monto exacto.`} />
      <OperationStepper current={1} />

      <View className="items-center rounded-3xl border border-mint-500/40 bg-mint-100 p-5">
        <Text className="text-xs font-semibold text-ink-700">Monto a transferir</Text>
        <Text className="mt-1 text-3xl font-extrabold text-ink-900">{formatMoney(quote.amount, quote.originCurrency)}</Text>
      </View>

      <View className="mt-5 gap-3">
        <View className="flex-row items-center justify-between rounded-2xl bg-white px-4 py-3">
          <View className="flex-1">
            <Text className="text-xs text-ink-500">Banco</Text>
            <Text className="mt-0.5 text-base font-bold text-ink-900">{targetBank}</Text>
          </View>
          <Text className="rounded-full bg-ink-50 px-3 py-1 text-xs font-bold text-ink-700">
            Corriente {account.currency === 'PEN' ? 'soles' : 'dólares'}
          </Text>
        </View>
        <CopyRow label="Titular" value={account.holder} />
        {interbank ? null : <CopyRow label="Número de cuenta" value={account.accountNumber} />}
        <CopyRow label="CCI" value={account.cci} />
      </View>

      <View className="mt-5 gap-3">
        {interbank ? (
          <AlertBanner
            variant="info"
            title="Transferencia interbancaria"
            message="No tenemos cuenta en tu banco. Usa el CCI para una transferencia interbancaria inmediata; tu banco podría cobrar una comisión."
          />
        ) : null}
        <AlertBanner variant="info" message="Guarda el número de operación y la constancia: los necesitarás en el siguiente paso." />
      </View>
    </Screen>
  )
}
