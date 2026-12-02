import '../../global.css'

import {
  Montserrat_400Regular,
  Montserrat_500Medium,
  Montserrat_600SemiBold,
  Montserrat_700Bold,
  Montserrat_800ExtraBold,
  useFonts,
} from '@expo-google-fonts/montserrat'
import { Stack } from 'expo-router'
import * as SplashScreen from 'expo-splash-screen'
import { StatusBar } from 'expo-status-bar'
import { useEffect } from 'react'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { colors } from '@/constants/theme'
import { useAuthStore } from '@/store/auth.store'

void SplashScreen.preventAutoHideAsync()

export default function RootLayout() {
  const isAuthenticated = useAuthStore((s) => s.user !== null)
  const [fontsLoaded, fontError] = useFonts({
    Montserrat_400Regular,
    Montserrat_500Medium,
    Montserrat_600SemiBold,
    Montserrat_700Bold,
    Montserrat_800ExtraBold,
  })
  const ready = fontsLoaded || !!fontError

  useEffect(() => {
    if (ready) void SplashScreen.hideAsync()
  }, [ready])

  if (!ready) return null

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
          <Stack.Screen
            name="accounts/new"
            options={{ presentation: 'transparentModal', animation: 'slide_from_bottom', contentStyle: { backgroundColor: 'transparent' } }}
          />
          <Stack.Screen name="operation" />
        </Stack.Protected>
      </Stack>
    </SafeAreaProvider>
  )
}
