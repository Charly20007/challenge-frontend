import { router } from 'expo-router'
import { View } from 'react-native'
import Animated, { FadeInUp, ZoomIn } from 'react-native-reanimated'
import { Illustration } from '@/components/illustrations/Illustration'
import { Button, Screen, Text } from '@/components/ui'
import { useAuthStore } from '@/store/auth.store'

export default function RegisterSuccessScreen() {
  const user = useAuthStore((s) => s.user)

  return (
    <Screen background="white" edges={['top', 'bottom']}>
      <Text accessibilityRole="header" className="mt-3 text-center text-[13px] font-bold text-ink-900">
        Perfil creado con éxito
      </Text>
      <View className="flex-1 items-center justify-center px-2">
        <Animated.View entering={ZoomIn.springify().damping(12)}>
          <Illustration kind="phone" size={120} />
        </Animated.View>
        <Animated.View entering={FadeInUp.delay(200)} style={{ marginTop: 32, alignItems: 'center' }}>
          <Text className="text-center text-lg font-bold leading-6 text-ink-900">
            ¡Felicitaciones {user?.firstName},{'\n'}tu perfil ha sido creado!
          </Text>
          <Text className="mt-4 text-center text-xs text-ink-700">
            Ya puedes empezar a <Text className="italic">Kambiar</Text> con{'\n'}la mejor tasa del mercado
          </Text>
        </Animated.View>
        <Animated.View entering={FadeInUp.delay(350)} style={{ marginTop: 40, width: '100%' }}>
          <Button title="Continuar" onPress={() => router.replace('/')} testID="onboarding-continue" />
        </Animated.View>
      </View>
    </Screen>
  )
}
