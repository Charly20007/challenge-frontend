import type { ReactNode } from 'react'
import { View } from 'react-native'
import { Text } from '@/components/ui'
import type { Quote } from '@/types/exchange'
import { formatMoney, formatRate } from '@/utils/format'

function Row({ label, value, bold }: { label: string; value: ReactNode; bold?: boolean }) {
  return (
    <View className="flex-row items-center justify-between py-1">
      <Text className={`text-[11px] ${bold ? 'font-bold' : ''} text-ink-900`}>{label}</Text>
      {typeof value === 'string' ? <Text className="text-[11px] font-bold text-ink-900">{value}</Text> : value}
    </View>
  )
}

/** Resumen de la cotización: envías, recibes, cupón y tipo de cambio. */
export function QuoteSummary({ quote }: { quote: Quote }) {
  const improved = !!quote.couponCode && quote.baseRate !== quote.rate
  return (
    <View className="rounded-lg bg-white px-4 py-3">
      <Row label="Tú envías" value={formatMoney(quote.amount, quote.originCurrency)} />
      <Row label="Tú recibes" value={formatMoney(quote.exchange, quote.destinationCurrency)} />
      {quote.couponCode ? <Row label="Cupón aplicado" value={quote.couponCode} /> : null}
      <View className="mt-1 border-t border-ink-900 pt-1">
        <Row
          label="Tipo de cambio utilizado"
          bold
          value={
            <Text className="text-[11px] font-bold text-ink-900">
              {improved ? <Text className="text-[11px] text-danger-600 line-through">{formatRate(quote.baseRate)} </Text> : null}
              {formatRate(quote.rate)}
            </Text>
          }
        />
      </View>
    </View>
  )
}
