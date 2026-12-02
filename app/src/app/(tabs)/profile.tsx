import { Ionicons } from '@expo/vector-icons'
import { Text, View } from 'react-native'
import { Button, Card, Header, Screen } from '@/components/ui'
import { colors } from '@/constants/theme'
import { useAccountsStore } from '@/store/accounts.store'
import { useAuthStore } from '@/store/auth.store'
import { useOperationStore } from '@/store/operation.store'

export default function ProfileScreen() {
  const user = useAuthStore((s) => s.user)
  const logout = useAuthStore((s) => s.logout)
  const accountsCount = useAccountsStore((s) => s.accounts.length)

  function handleLogout() {
    useOperationStore.getState().reset()
    useAccountsStore.getState().reset()
    logout()
  }

  const rows = [
    { icon: 'id-card-outline' as const, label: user?.documentType ?? 'Documento', value: user?.documentNumber },
    { icon: 'call-outline' as const, label: 'Celular', value: user?.phone },
    { icon: 'mail-outline' as const, label: 'Correo', value: user?.email },
    { icon: 'card-outline' as const, label: 'Cuentas registradas', value: String(accountsCount) },
  ]

  return (
    <Screen>
      <Header title="Mi perfil" back={false} />
      <Card className="items-center">
        <View className="h-20 w-20 items-center justify-center rounded-full bg-ink-900">
          <Text className="text-2xl font-extrabold text-mint-500">
            {user?.firstName.charAt(0)}
            {user?.lastName.charAt(0)}
          </Text>
        </View>
        <Text className="mt-4 text-xl font-extrabold text-ink-900">
          {user?.firstName} {user?.lastName}
        </Text>
      </Card>
      <Card className="mt-4 gap-4">
        {rows.map((row) => (
          <View key={row.label} className="flex-row items-center gap-3">
            <Ionicons name={row.icon} size={20} color={colors.ink500} />
            <Text className="flex-1 text-sm text-ink-500">{row.label}</Text>
            <Text numberOfLines={1} className="max-w-[55%] text-sm font-semibold text-ink-900">
              {row.value}
            </Text>
          </View>
        ))}
      </Card>
      <Button title="Cerrar sesión" variant="danger" onPress={handleLogout} className="mt-8" />
    </Screen>
  )
}
