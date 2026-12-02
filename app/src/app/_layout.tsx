import '../../global.css'

import { Stack } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { colors } from '@/constants/theme'
import { useAuthStore } from '@/store/auth.store'

export default function RootLayout() {
  const isAuthenticated = useAuthStore((s) => s.user !== null)

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerShown: false,
          animation: 'slide_from_right',
          contentStyle: { backgroundColor: colors.ink50 },
        }}
      >
        {/* Rutas públicas: solo sin sesión */}
        <Stack.Protected guard={!isAuthenticated}>
          <Stack.Screen name="(auth)" />
        </Stack.Protected>

        {/* Rutas privadas: requieren sesión */}
        <Stack.Protected guard={isAuthenticated}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="onboarding/success" options={{ gestureEnabled: false, animation: 'fade' }} />
          <Stack.Screen name="accounts/new" options={{ presentation: 'modal' }} />
          <Stack.Screen name="operation" />
        </Stack.Protected>
      </Stack>
    </SafeAreaProvider>
  )
}
