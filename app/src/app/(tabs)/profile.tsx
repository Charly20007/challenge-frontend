import { Ionicons } from '@expo/vector-icons'
import { View } from 'react-native'
import { Button, Header, Screen, Text } from '@/components/ui'
import { colors } from '@/constants/theme'
import { useAccountsStore } from '@/store/accounts.store'
import { useAuthStore } from '@/store/auth.store'
import { useOperationStore } from '@/store/operation.store'

export default function ProfileScreen() {
  const user = useAuthStore((s) => s.user)
  const accountsCount = useAccountsStore((s) => s.accounts.length)

  function handleLogout() {
    useOperationStore.getState().reset()
    useOperationStore.getState().clearHistory()
    useAccountsStore.getState().reset()
    useAuthStore.getState().logout()
  }

  const initials = (user?.fullName ?? '')
    .split(' ')
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join('')

  const rows = [
    { icon: 'id-card-outline' as const, label: user?.documentType ?? 'Documento', value: user?.documentNumber },
    { icon: 'call-outline' as const, label: 'Celular', value: user?.phone },
    { icon: 'mail-outline' as const, label: 'Correo', value: user?.email },
    { icon: 'card-outline' as const, label: 'Cuentas registradas', value: String(accountsCount) },
  ]

  return (
    <Screen header={<Header title="Mi perfil" back={false} />} footer={<Button title="Cerrar sesión" variant="danger" onPress={handleLogout} />}>
      <View className="items-center rounded-lg bg-white p-5">
        <View className="h-16 w-16 items-center justify-center rounded-full bg-ink-900">
          <Text className="text-lg font-bold text-mint-500">{initials}</Text>
        </View>
        <Text className="mt-3 text-base font-bold text-ink-900">{user?.fullName}</Text>
      </View>
      <View className="mt-3 gap-4 rounded-lg bg-white p-4">
        {rows.map((row) => (
          <View key={row.label} className="flex-row items-center gap-3">
            <Ionicons name={row.icon} size={18} color={colors.ink500} />
            <Text className="flex-1 text-xs text-ink-500">{row.label}</Text>
            <Text numberOfLines={1} className="max-w-[55%] text-xs font-semibold text-ink-900">
              {row.value}
            </Text>
          </View>
        ))}
      </View>
    </Screen>
  )
}
