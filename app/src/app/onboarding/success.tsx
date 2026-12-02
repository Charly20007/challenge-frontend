import { Ionicons } from '@expo/vector-icons'
import { router } from 'expo-router'
import { Text, View } from 'react-native'
import Animated, { ZoomIn, FadeInUp } from 'react-native-reanimated'
import { Button, Card, Screen } from '@/components/ui'
import { colors } from '@/constants/theme'
import { useAuthStore } from '@/store/auth.store'

export default function RegisterSuccessScreen() {
  const user = useAuthStore((s) => s.user)

  const rows = [
    { label: 'Nombre', value: `${user?.firstName ?? ''} ${user?.lastName ?? ''}` },
    { label: user?.documentType ?? 'Documento', value: user?.documentNumber ?? '' },
    { label: 'Celular', value: user?.phone ?? '' },
    { label: 'Correo', value: user?.email ?? '' },
  ]

  return (
    <Screen edges={['top', 'bottom']} footer={<Button title="Empezar a cambiar" onPress={() => router.replace('/')} />}>
      <View className="flex-1 items-center justify-center py-8">
        <Animated.View entering={ZoomIn.springify().damping(12)}>
          <View className="h-28 w-28 items-center justify-center rounded-full bg-mint-100">
            <Ionicons name="checkmark-circle" size={72} color={colors.mint600} />
          </View>
        </Animated.View>
        <Animated.View entering={FadeInUp.delay(200)} style={{ marginTop: 32, alignItems: 'center' }}>
          <Text accessibilityRole="header" className="text-center text-3xl font-extrabold text-ink-900">
            ¡Registro exitoso!
          </Text>
          <Text className="mt-3 text-center text-sm leading-5 text-ink-500">
            Hola {user?.firstName}, tus datos fueron registrados correctamente. Ya puedes realizar tu primera operación.
          </Text>
        </Animated.View>
        <Animated.View entering={FadeInUp.delay(350)} style={{ marginTop: 32, width: '100%' }}>
          <Card className="gap-3">
            {rows.map((row) => (
              <View key={row.label} className="flex-row justify-between gap-4">
                <Text className="text-sm text-ink-500">{row.label}</Text>
                <Text numberOfLines={1} className="flex-1 text-right text-sm font-semibold text-ink-900">
                  {row.value}
                </Text>
              </View>
            ))}
          </Card>
        </Animated.View>
      </View>
    </Screen>
  )
}
