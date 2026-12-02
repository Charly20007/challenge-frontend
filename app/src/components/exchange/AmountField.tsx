import { Text, TextInput, View } from 'react-native'
import { colors } from '@/constants/theme'
import type { Currency } from '@/types/exchange'
import { CURRENCY_LABEL, CURRENCY_SYMBOL } from '@/utils/format'

interface AmountFieldProps {
  label: string
  currency: Currency
  value: string
  onChangeText?: (value: string) => void
  readOnly?: boolean
  loading?: boolean
  invalid?: boolean
  testID?: string
}

export function AmountField({ label, currency, value, onChangeText, readOnly, loading, invalid, testID }: AmountFieldProps) {
  return (
    <View className={`h-20 flex-row overflow-hidden rounded-2xl border-2 bg-white ${invalid ? 'border-danger-600' : 'border-ink-100'}`}>
      <View className="flex-1 justify-center px-4">
        <Text className="text-xs font-semibold text-ink-500">{label}</Text>
        <View className="mt-0.5 flex-row items-center gap-1">
          <Text className="text-2xl font-extrabold text-ink-300">{CURRENCY_SYMBOL[currency]}</Text>
          <TextInput
            testID={testID}
            accessibilityLabel={label}
            value={value}
            onChangeText={onChangeText}
            editable={!readOnly}
            keyboardType="decimal-pad"
            selectTextOnFocus={!readOnly}
            placeholder="0.00"
            placeholderTextColor={colors.ink300}
            className={`flex-1 text-2xl font-extrabold ${loading ? 'text-ink-500' : 'text-ink-900'}`}
          />
        </View>
      </View>
      <View className="w-24 items-center justify-center bg-ink-900">
        <Text className="text-sm font-bold text-white">{CURRENCY_LABEL[currency]}</Text>
      </View>
    </View>
  )
}
