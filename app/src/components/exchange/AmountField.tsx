import { Ionicons } from '@expo/vector-icons'
import { Pressable, TextInput, View } from 'react-native'
import { Text } from '@/components/ui'
import { colors, fonts } from '@/constants/theme'
import type { Currency } from '@/types/exchange'
import { CURRENCY_LABEL } from '@/utils/format'

interface AmountFieldProps {
  label: string
  currency: Currency
  value: string
  onChangeText?: (value: string) => void
  onCurrencyPress?: () => void
  readOnly?: boolean
  loading?: boolean
  invalid?: boolean
  testID?: string
}

/** Caja de monto del Figma: monto en fondo gris y moneda en bloque azul oscuro. */
export function AmountField({ label, currency, value, onChangeText, onCurrencyPress, readOnly, loading, invalid, testID }: AmountFieldProps) {
  return (
    <View className={`h-14 flex-row overflow-hidden rounded-lg ${invalid ? 'border border-danger-600' : ''}`}>
      <View className="flex-1 justify-center bg-field px-3">
        <Text className="text-[10px] text-ink-700">{label}</Text>
        <TextInput
          testID={testID}
          accessibilityLabel={label}
          value={value}
          onChangeText={onChangeText}
          editable={!readOnly}
          keyboardType="decimal-pad"
          selectTextOnFocus={!readOnly}
          placeholder="0.00"
          placeholderTextColor={colors.ink400}
          style={{ fontFamily: fonts.bold }}
          className={`p-0 text-base ${loading ? 'text-ink-500' : 'text-ink-900'}`}
        />
      </View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Moneda: ${CURRENCY_LABEL[currency]}. Cambiar`}
        onPress={onCurrencyPress}
        className="w-[30%] flex-row items-center justify-center gap-1 bg-ink-900"
      >
        <Text className="text-xs font-bold text-white">{CURRENCY_LABEL[currency]}</Text>
        <Ionicons name="chevron-down" size={12} color={colors.white} />
      </Pressable>
    </View>
  )
}
