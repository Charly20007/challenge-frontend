import { Text, View } from 'react-native'
import type { Quote } from '@/types/exchange'
import { formatMoney, formatRate } from '@/utils/format'

export function QuoteSummary({ quote }: { quote: Quote }) {
  return (
    <View className="mb-6 flex-row rounded-3xl bg-ink-900 p-5">
      <View className="flex-1">
        <Text className="text-xs text-ink-300">Envías</Text>
        <Text className="mt-1 text-lg font-extrabold text-white">{formatMoney(quote.amount, quote.originCurrency)}</Text>
      </View>
      <View className="flex-1">
        <Text className="text-xs text-ink-300">Recibes</Text>
        <Text className="mt-1 text-lg font-extrabold text-mint-500">{formatMoney(quote.exchange, quote.destinationCurrency)}</Text>
      </View>
      <View>
        <Text className="text-xs text-ink-300">T.C.</Text>
        <Text className="mt-1 text-lg font-extrabold text-white">{formatRate(quote.rate)}</Text>
      </View>
    </View>
  )
}
