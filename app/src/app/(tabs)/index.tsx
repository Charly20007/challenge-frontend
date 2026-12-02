import { Text, View } from 'react-native'
import { Screen } from '@/components/ui'
import { useAuthStore } from '@/store/auth.store'

export default function HomeScreen() {
  const user = useAuthStore((s) => s.user)
  return (
    <Screen dark>
      <View className="mt-2">
        <Text className="text-sm text-ink-300">Hola, {user?.firstName} 👋</Text>
      </View>
    </Screen>
  )
}
