import { Ionicons } from '@expo/vector-icons'
import * as Haptics from 'expo-haptics'
import { useState } from 'react'
import { ActivityIndicator, Pressable, TextInput, View } from 'react-native'
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated'
import { FieldError, Text } from '@/components/ui'
import { colors, fonts } from '@/constants/theme'
import {
  selectAmountError,
  selectDestinationCurrency,
  selectExchange,
  selectKoins,
  useExchangeStore,
} from '@/store/exchange.store'
import { formatAmount, formatRate, sanitizeAmountInput } from '@/utils/format'
import { AmountField } from './AmountField'

/** Calculadora del inicio: pestañas Compra/Venta, montos, ahorro, koins y cupón. */
export function ExchangeCalculator() {
  const rate = useExchangeStore((s) => s.rate)
  const originCurrency = useExchangeStore((s) => s.originCurrency)
  const destinationCurrency = useExchangeStore(selectDestinationCurrency)
  const amountInput = useExchangeStore((s) => s.amountInput)
  const exchange = useExchangeStore(selectExchange)
  const savings = useExchangeStore((s) => s.savings)
  const koins = useExchangeStore(selectKoins)
  const calculating = useExchangeStore((s) => s.calculating)
  const calcError = useExchangeStore((s) => s.calcError)
  const amountError = useExchangeStore(selectAmountError)
  const coupon = useExchangeStore((s) => s.coupon)
  const couponLoading = useExchangeStore((s) => s.couponLoading)
  const couponError = useExchangeStore((s) => s.couponError)
  const { setAmount, setOriginCurrency, swapCurrencies, applyCoupon, removeCoupon } = useExchangeStore.getState()

  const [couponInput, setCouponInput] = useState('')
  const rotation = useSharedValue(0)
  const swapStyle = useAnimatedStyle(() => ({ transform: [{ rotate: `${rotation.value}deg` }] }))

  function swap() {
    rotation.value = withSpring(rotation.value + 180, { damping: 14 })
    void Haptics.selectionAsync()
    swapCurrencies()
  }

  // Compra: Kambista compra tus dólares (envías USD). Venta: Kambista te vende dólares (envías PEN).
  const tabs = [
    { origin: 'USD' as const, label: 'Compra', value: rate?.bid },
    { origin: 'PEN' as const, label: 'Venta', value: rate?.ask },
  ]

  return (
    <View className="rounded-lg bg-white p-3">
      <View accessibilityRole="tablist" className="mb-4 flex-row">
        {tabs.map((tab) => {
          const active = originCurrency === tab.origin
          return (
            <Pressable
              key={tab.label}
              accessibilityRole="tab"
              accessibilityState={{ selected: active }}
              onPress={() => setOriginCurrency(tab.origin)}
              className={`h-9 flex-1 items-center justify-center ${active ? 'bg-ink-900' : 'bg-white'}`}
            >
              <Text className={`text-[11px] ${active ? 'font-bold text-white' : 'text-ink-400'}`}>
                {tab.label}: {tab.value ? formatRate(tab.value) : '—'}
              </Text>
            </Pressable>
          )
        })}
      </View>

      <View className="px-1">
        <AmountField
          label="¿Cuánto envías?"
          testID="amount-send"
          currency={originCurrency}
          value={amountInput}
          invalid={!!amountError}
          onChangeText={(text) => setAmount(sanitizeAmountInput(text))}
          onCurrencyPress={swap}
        />
        <View className="z-10 -my-2.5 items-center">
          <Pressable
            testID="swap-currencies"
            accessibilityRole="button"
            accessibilityLabel="Invertir monedas"
            onPress={swap}
            className="h-7 w-7 items-center justify-center rounded-full border border-ink-200 bg-white"
          >
            <Animated.View style={swapStyle}>
              <Ionicons name="sync" size={16} color={colors.ink900} />
            </Animated.View>
          </Pressable>
        </View>
        <AmountField
          label="Entonces recibes"
          testID="amount-receive"
          currency={destinationCurrency}
          value={exchange > 0 ? formatAmount(exchange) : '0.00'}
          loading={calculating}
          onCurrencyPress={swap}
          readOnly
        />
        <FieldError message={amountError ?? calcError?.data.message} />

        <View className="mt-3 flex-row justify-between">
          <View>
            <Text className="text-[11px] text-ink-900">Ahorro estimado:</Text>
            <Text className="text-[11px] font-semibold text-ink-900">
              {savings ? `${savings.currency} ${savings.amount}` : '—'}
            </Text>
          </View>
          <View className="items-end">
            <Text className="text-[11px] text-ink-900">Koins</Text>
            <Text className="text-[11px] font-semibold text-ink-900">{formatAmount(koins, 0)}</Text>
          </View>
        </View>

        {coupon ? (
          <View className="mt-4 h-10 flex-row items-center justify-between rounded-lg bg-mint-100 px-3">
            <Text className="text-xs text-ink-900">
              Cupón <Text className="font-bold">{coupon.code}</Text> aplicado
            </Text>
            <Pressable accessibilityRole="button" accessibilityLabel="Quitar cupón" onPress={removeCoupon} hitSlop={8}>
              <Ionicons name="close-circle" size={18} color={colors.ink700} />
            </Pressable>
          </View>
        ) : (
          <View className={`mt-4 h-10 flex-row overflow-hidden rounded-lg border ${couponError ? 'border-danger-600' : 'border-ink-200'}`}>
            <TextInput
              accessibilityLabel="Cupón"
              value={couponInput}
              onChangeText={(text) => setCouponInput(text.toUpperCase())}
              placeholder="Ingresa el cupón"
              placeholderTextColor={colors.ink300}
              autoCapitalize="characters"
              style={{ fontFamily: fonts.regular }}
              className="flex-1 px-3 text-center text-xs text-ink-900"
            />
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Aplicar cupón"
              onPress={() => void applyCoupon(couponInput)}
              className="w-[26%] items-center justify-center bg-ink-900"
            >
              {couponLoading ? <ActivityIndicator color={colors.white} size="small" /> : <Text className="text-[10px] font-bold text-white">APLICAR</Text>}
            </Pressable>
          </View>
        )}
        <FieldError message={couponError} />

        <View className="mb-1 mt-4 flex-row items-center justify-center gap-2">
          <Ionicons name="ribbon-outline" size={22} color={colors.mint600} />
          <View>
            <Text className="text-[11px] text-ink-900">¿Monto mayor a $5.000 o S/18.000?</Text>
            <Text className="text-[11px] font-bold text-ink-900 underline">¡Obtén un Tipo de Cambio Preferencial!</Text>
          </View>
        </View>
      </View>
    </View>
  )
}
