import { Ionicons } from '@expo/vector-icons'
import { router } from 'expo-router'
import { Alert, Platform, View } from 'react-native'
import Animated, { FadeInDown, LinearTransition } from 'react-native-reanimated'
import { AccountCard } from '@/components/accounts/AccountCard'
import { Button, Header, Screen, Text } from '@/components/ui'
import { colors } from '@/constants/theme'
import { useAccountsStore } from '@/store/accounts.store'
import type { BankAccount } from '@/types/catalog'

function confirmRemove(account: BankAccount, onConfirm: () => void) {
  const message = '¿Seguro que deseas eliminar esta cuenta?'
  if (Platform.OS === 'web') {
    if (globalThis.confirm?.(message)) onConfirm()
    return
  }
  Alert.alert('Eliminar cuenta', message, [
    { text: 'Cancelar', style: 'cancel' },
    { text: 'Eliminar', style: 'destructive', onPress: onConfirm },
  ])
}

export default function AccountsScreen() {
  const accounts = useAccountsStore((s) => s.accounts)
  const remove = useAccountsStore((s) => s.remove)

  return (
    <Screen
      header={<Header title="Mis cuentas" back={false} />}
      footer={<Button title="Agregar cuenta" onPress={() => router.push('/accounts/new')} testID="add-account" />}
    >
      {accounts.length === 0 ? (
        <View className="flex-1 items-center justify-center py-16">
          <View className="h-16 w-16 items-center justify-center rounded-full bg-mint-100">
            <Ionicons name="card-outline" size={30} color={colors.ink900} />
          </View>
          <Text className="mt-4 text-sm font-bold text-ink-900">Aún no tienes cuentas</Text>
          <Text className="mt-1 text-center text-xs text-ink-500">Agrega una cuenta en soles o dólares para recibir tu cambio.</Text>
        </View>
      ) : (
        <View className="gap-3">
          {accounts.map((account, index) => (
            <Animated.View key={account.id} entering={FadeInDown.delay(index * 60)} layout={LinearTransition}>
              <AccountCard account={account} onRemove={() => confirmRemove(account, () => remove(account.id))} />
            </Animated.View>
          ))}
        </View>
      )}
    </Screen>
  )
}
