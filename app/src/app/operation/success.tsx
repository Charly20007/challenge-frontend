import { Ionicons } from '@expo/vector-icons'
import { Redirect, router } from 'expo-router'
import { Text, View } from 'react-native'
import Animated, { FadeInUp, ZoomIn } from 'react-native-reanimated'
import { OperationStepper } from '@/components/operation/OperationStepper'
import { Button, Card, Screen } from '@/components/ui'
import { colors } from '@/constants/theme'
import { catalogService } from '@/services/catalog.service'
import { useOperationStore } from '@/store/operation.store'
import { formatDateTime, formatMoney, formatRate, maskAccountNumber } from '@/utils/format'

export default function OperationSuccessScreen() {
  const operation = useOperationStore((s) => s.operation)
  if (!operation) return <Redirect href="/" />

  const rows = [
    { label: 'Código', value: operation.id },
    { label: 'Fecha', value: formatDateTime(operation.createdAt) },
    { label: 'Envías', value: formatMoney(operation.quote.amount, operation.quote.originCurrency) },
    { label: 'Recibes', value: formatMoney(operation.quote.exchange, operation.quote.destinationCurrency) },
    { label: 'Tipo de cambio', value: formatRate(operation.quote.rate) },
    { label: 'Banco de origen', value: operation.originBank.name },
    { label: 'Origen de fondos', value: operation.sourceFund.name },
    {
      label: 'Cuenta destino',
      value: `${operation.destinationBank.alias} · ${catalogService.accountTypeLabel(operation.destinationAccount.accountType)} · ${maskAccountNumber(operation.destinationAccount.accountNumber)}`,
    },
    { label: 'N.º de operación', value: operation.operationNumber },
    { label: 'Voucher', value: operation.voucher.name },
  ]

  function finish() {
    router.dismissTo('/')
    useOperationStore.getState().reset()
  }

  return (
    <Screen edges={['top', 'bottom']} footer={<Button title="Volver al inicio" onPress={finish} testID="operation-finish" />}>
      <OperationStepper current={3} />
      <View className="items-center">
        <Animated.View entering={ZoomIn.springify().damping(12)}>
          <View className="h-24 w-24 items-center justify-center rounded-full bg-mint-100">
            <Ionicons name="checkmark-circle" size={64} color={colors.mint600} />
          </View>
        </Animated.View>
        <Text accessibilityRole="header" className="mt-5 text-2xl font-extrabold text-ink-900">
          ¡Operación creada!
        </Text>
        <Text className="mt-2 text-center text-sm text-ink-500">
          Estamos validando tu transferencia. Recibirás tu dinero en los próximos minutos.
        </Text>
        <Text className="mt-3 overflow-hidden rounded-full bg-warning-500/15 px-3 py-1 text-xs font-bold text-warning-500">En validación</Text>
      </View>

      <Animated.View entering={FadeInUp.delay(250)} style={{ marginTop: 24 }}>
        <Card className="gap-3">
          {rows.map((row) => (
            <View key={row.label} className="flex-row justify-between gap-4">
              <Text className="text-sm text-ink-500">{row.label}</Text>
              <Text className="flex-1 text-right text-sm font-semibold text-ink-900">{row.value}</Text>
            </View>
          ))}
        </Card>
      </Animated.View>
    </Screen>
  )
}
