import { Ionicons } from '@expo/vector-icons'
import { Pressable, Text, View } from 'react-native'
import { colors } from '@/constants/theme'
import { catalogService } from '@/services/catalog.service'
import type { BankAccount } from '@/types/catalog'
import { CURRENCY_LABEL, maskAccountNumber } from '@/utils/format'

interface AccountCardProps {
  account: BankAccount
  selected?: boolean
  onPress?: () => void
  onRemove?: () => void
}

/** Tarjeta de cuenta bancaria: se usa en el listado y como opción seleccionable en la operación. */
export function AccountCard({ account, selected, onPress, onRemove }: AccountCardProps) {
  const bank = catalogService.findBank(account.bankId)
  const title = account.alias || bank?.alias || 'Cuenta'

  return (
    <Pressable
      accessibilityRole={onPress ? 'radio' : undefined}
      accessibilityState={onPress ? { checked: !!selected } : undefined}
      accessibilityLabel={`${title}, ${bank?.name}, ${maskAccountNumber(account.accountNumber)}`}
      disabled={!onPress}
      onPress={onPress}
      className={`flex-row items-center gap-4 rounded-2xl border-2 bg-white p-4 ${selected ? 'border-mint-500 bg-mint-100' : 'border-ink-100'}`}
    >
      <View className="h-11 w-11 items-center justify-center rounded-xl bg-ink-900">
        <Text className="text-xs font-extrabold text-mint-500">{(bank?.alias ?? '?').slice(0, 3).toUpperCase()}</Text>
      </View>
      <View className="flex-1">
        <Text numberOfLines={1} className="text-base font-bold text-ink-900">
          {title}
        </Text>
        <Text className="mt-0.5 text-xs text-ink-500">
          {catalogService.accountTypeLabel(account.accountType)} · {CURRENCY_LABEL[account.currency]} · {maskAccountNumber(account.accountNumber)}
        </Text>
      </View>
      {onRemove ? (
        <Pressable accessibilityRole="button" accessibilityLabel={`Eliminar cuenta ${title}`} onPress={onRemove} hitSlop={10}>
          <Ionicons name="trash-outline" size={20} color={colors.danger600} />
        </Pressable>
      ) : null}
      {onPress ? (
        <Ionicons name={selected ? 'radio-button-on' : 'radio-button-off'} size={22} color={selected ? colors.mint600 : colors.ink300} />
      ) : null}
    </Pressable>
  )
}
