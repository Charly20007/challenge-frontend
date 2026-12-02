import { ActivityIndicator, Text, View } from 'react-native'
import { colors } from '@/constants/theme'
import { formatRate } from '@/utils/format'

interface RateBadgesProps {
  bid?: number
  ask?: number
  loading?: boolean
}

function Badge({ label, value, loading }: { label: string; value?: number; loading?: boolean }) {
  return (
    <View className="flex-1 items-center rounded-2xl bg-ink-800 px-4 py-3">
      <Text className="text-xs font-semibold text-ink-300">{label}</Text>
      {loading || value === undefined ? (
        <ActivityIndicator className="mt-1" color={colors.mint500} />
      ) : (
        <Text accessibilityLabel={`${label} ${formatRate(value)}`} className="mt-0.5 text-xl font-extrabold text-white">
          {formatRate(value)}
        </Text>
      )}
    </View>
  )
}

export function RateBadges({ bid, ask, loading }: RateBadgesProps) {
  return (
    <View className="flex-row gap-3">
      <Badge label="Compra" value={bid} loading={loading} />
      <Badge label="Venta" value={ask} loading={loading} />
    </View>
  )
}
