import { Ionicons } from '@expo/vector-icons'
import { View } from 'react-native'
import Animated, { FadeInDown } from 'react-native-reanimated'
import { Header, Screen, Text } from '@/components/ui'
import { colors } from '@/constants/theme'
import { useOperationStore } from '@/store/operation.store'
import { formatDateTime, formatMoney } from '@/utils/format'

/** Mis operaciones: las operaciones creadas durante la sesión. */
export default function HistoryScreen() {
  const history = useOperationStore((s) => s.history)

  return (
    <Screen header={<Header title="Mis operaciones" back={false} />}>
      {history.length === 0 ? (
        <View className="flex-1 items-center justify-center py-16">
          <View className="h-16 w-16 items-center justify-center rounded-full bg-mint-100">
            <Ionicons name="document-text-outline" size={30} color={colors.ink900} />
          </View>
          <Text className="mt-4 text-sm font-bold text-ink-900">Aún no tienes operaciones</Text>
          <Text className="mt-1 text-center text-xs text-ink-500">Cuando realices un cambio lo verás aquí.</Text>
        </View>
      ) : (
        <View className="gap-3">
          {history.map((operation, index) => (
            <Animated.View key={operation.id} entering={FadeInDown.delay(index * 60)}>
              <View className="rounded-lg bg-white p-4">
                <View className="flex-row items-center justify-between">
                  <Text className="text-xs font-bold text-ink-900">{operation.id}</Text>
                  <Text className="rounded bg-warn-100 px-2 py-0.5 text-[10px] font-semibold text-warn-700">En validación</Text>
                </View>
                <Text className="mt-1 text-[11px] text-ink-500">{formatDateTime(operation.createdAt)}</Text>
                <View className="mt-3 flex-row justify-between">
                  <Text className="text-xs text-ink-700">
                    Envías <Text className="font-semibold text-ink-900">{formatMoney(operation.quote.amount, operation.quote.originCurrency)}</Text>
                  </Text>
                  <Text className="text-xs text-ink-700">
                    Recibes <Text className="font-semibold text-ink-900">{formatMoney(operation.quote.exchange, operation.quote.destinationCurrency)}</Text>
                  </Text>
                </View>
              </View>
            </Animated.View>
          ))}
        </View>
      )}
    </Screen>
  )
}
