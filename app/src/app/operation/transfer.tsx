import { Redirect, router } from 'expo-router'
import { View } from 'react-native'
import { Illustration } from '@/components/illustrations/Illustration'
import { CopyRow } from '@/components/operation/CopyRow'
import { OperationStepper } from '@/components/operation/OperationStepper'
import { Button, Header, Screen, Text } from '@/components/ui'
import { catalogService } from '@/services/catalog.service'
import { findKambistaAccount } from '@/services/kambistaAccounts'
import { quoteExpiresAt, useOperationStore } from '@/store/operation.store'
import { formatMoney } from '@/utils/format'

export default function OperationTransferScreen() {
  const quote = useOperationStore((s) => s.quote)
  const details = useOperationStore((s) => s.details)
  const startedAt = useOperationStore((s) => s.startedAt)

  if (!quote || !details) return <Redirect href="/" />

  const { account, interbank } = findKambistaAccount(details.originBankId, quote.originCurrency)
  const bank = catalogService.findBank(account.bankId)

  return (
    <Screen
      edges={['top', 'bottom']}
      header={
        <>
          <Header title="Transfiere a Kambista" />
          <OperationStepper current={1} />
        </>
      }
      footer={<Button title="Ya hice mi transferencia" onPress={() => router.push('/operation/voucher')} testID="transfer-done" />}
    >
      <View className="mb-4 flex-row items-center justify-between">
        <Text className="text-[11px] text-ink-700">El tipo de cambio podría actualizarse a las:</Text>
        <Text className="text-base font-bold text-ink-900">{quoteExpiresAt(startedAt)}</Text>
      </View>

      <View className="items-center rounded-lg bg-white px-5 py-5">
        <Illustration kind="wallet" size={72} />
        <Text className="mt-4 text-sm text-ink-900">
          Transfiere desde tu app bancaria y guarda el <Text className="font-semibold underline">número o código de operación</Text> para el
          siguiente paso.
        </Text>

        <View className="mt-5 w-full gap-3 rounded-lg border border-ink-200 p-4">
          <CopyRow label="Banco" value={bank?.alias ?? ''} copyable={false} />
          <CopyRow label="Monto" value={formatMoney(quote.amount, quote.originCurrency)} />
          {interbank ? (
            <CopyRow label="CCI (transferencia interbancaria)" value={account.cci} />
          ) : (
            <CopyRow label="Número de cuenta" value={account.accountNumber} />
          )}
          <CopyRow label="RUC" value={account.ruc} />
          <CopyRow label="Titular de la cuenta" value={account.holder} copyable={false} />
          <CopyRow label="Tipo de cuenta" value={account.accountType} copyable={false} />
        </View>
      </View>
    </Screen>
  )
}
