import { Ionicons } from '@expo/vector-icons'
import { Pressable, View } from 'react-native'
import { Text } from '@/components/ui'
import { colors } from '@/constants/theme'
import { catalogService } from '@/services/catalog.service'
import type { BankAccount } from '@/types/catalog'
import { maskAccountNumber } from '@/utils/format'

/** "Alias - Banco - PEN" como en el Figma. */
export function accountTitle(account: BankAccount) {
  const bank = catalogService.findBank(account.bankId)
  return [account.alias || 'Mi cuenta', bank?.alias, account.currency].filter(Boolean).join(' - ')
}

interface AccountCardProps {
  account: BankAccount
  onRemove?: () => void
}

export function AccountCard({ account, onRemove }: AccountCardProps) {
  const bank = catalogService.findBank(account.bankId)
  return (
    <View className="flex-row items-center gap-3 rounded-lg bg-white p-4">
      <View className="h-9 w-9 items-center justify-center rounded-md bg-ink-900">
        <Text className="text-[9px] font-bold text-white">{(bank?.alias ?? '?').slice(0, 4).toUpperCase()}</Text>
      </View>
      <View className="flex-1">
        <Text numberOfLines={1} className="text-[13px] font-semibold text-ink-900">
          {accountTitle(account)}
        </Text>
        <Text className="mt-0.5 text-[11px] text-ink-500">
          {catalogService.accountTypeLabel(account.accountType)} · {maskAccountNumber(account.accountNumber)}
        </Text>
      </View>
      {onRemove ? (
        <Pressable accessibilityRole="button" accessibilityLabel={`Eliminar cuenta ${accountTitle(account)}`} onPress={onRemove} hitSlop={10}>
          <Ionicons name="trash-outline" size={18} color={colors.danger600} />
        </Pressable>
      ) : null}
    </View>
  )
}
