import { Ionicons } from '@expo/vector-icons'
import * as Haptics from 'expo-haptics'
import { Pressable, Text, View } from 'react-native'
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated'
import { Button, Card } from '@/components/ui'
import { colors } from '@/constants/theme'
import {
  selectAmountError,
  selectCanOperate,
  selectDestinationCurrency,
  useExchangeStore,
} from '@/store/exchange.store'
import { formatAmount, formatRate, sanitizeAmountInput } from '@/utils/format'
import { AmountField } from './AmountField'

interface ExchangeCalculatorProps {
  onStart: () => void
}

export function ExchangeCalculator({ onStart }: ExchangeCalculatorProps) {
  const originCurrency = useExchangeStore((s) => s.originCurrency)
  const destinationCurrency = useExchangeStore(selectDestinationCurrency)
  const amountInput = useExchangeStore((s) => s.amountInput)
  const exchange = useExchangeStore((s) => s.exchange)
  const appliedRate = useExchangeStore((s) => s.appliedRate)
  const savings = useExchangeStore((s) => s.savings)
  const calculating = useExchangeStore((s) => s.calculating)
  const calcError = useExchangeStore((s) => s.calcError)
  const amountError = useExchangeStore(selectAmountError)
  const canOperate = useExchangeStore(selectCanOperate)
  const setAmount = useExchangeStore((s) => s.setAmount)
  const swapCurrencies = useExchangeStore((s) => s.swapCurrencies)

  const rotation = useSharedValue(0)
  const swapStyle = useAnimatedStyle(() => ({ transform: [{ rotate: `${rotation.value}deg` }] }))

  function swap() {
    rotation.value = withSpring(rotation.value + 180, { damping: 14 })
    void Haptics.selectionAsync()
    swapCurrencies()
  }

  const message = amountError ?? calcError?.data.message ?? null

  return (
    <Card>
      <View>
        <AmountField
          label="¿Cuánto envías?"
          testID="amount-send"
          currency={originCurrency}
          value={amountInput}
          invalid={!!amountError}
          onChangeText={(text) => setAmount(sanitizeAmountInput(text))}
        />

        <View className="z-10 -my-3 items-center">
          <Pressable
            testID="swap-currencies"
            accessibilityRole="button"
            accessibilityLabel="Invertir monedas"
            onPress={swap}
            className="h-12 w-12 items-center justify-center rounded-full border-4 border-white bg-mint-500"
          >
            <Animated.View style={swapStyle}>
              <Ionicons name="swap-vertical" size={22} color={colors.ink900} />
            </Animated.View>
          </Pressable>
        </View>

        <AmountField
          label="Entonces recibes"
          testID="amount-receive"
          currency={destinationCurrency}
          value={exchange > 0 ? formatAmount(exchange) : '0.00'}
          loading={calculating}
          readOnly
        />
      </View>

      <View className="mt-3 min-h-10">
        {message ? (
          <Text accessibilityRole="alert" className="text-xs font-medium text-danger-600">
            {message}
          </Text>
        ) : appliedRate ? (
          <View className="flex-row flex-wrap justify-between gap-1">
            <Text className="text-xs text-ink-500">
              Tipo de cambio: <Text className="font-bold text-ink-900">{formatRate(appliedRate)}</Text>
            </Text>
            {savings && Number(savings.amount) > 0 ? (
              <Text className="text-xs text-ink-500">
                Ahorro: <Text className="font-bold text-mint-600">{`${savings.currency} ${savings.amount}`}</Text>
              </Text>
            ) : null}
          </View>
        ) : null}
      </View>

      <Button title="Iniciar operación" onPress={onStart} disabled={!canOperate} testID="start-operation" className="mt-2" />
    </Card>
  )
}
