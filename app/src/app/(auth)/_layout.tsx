import { Stack } from 'expo-router'
import { colors } from '@/constants/theme'

export const unstable_settings = { anchor: 'login' }

export default function AuthLayout() {
  return <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.white } }} />
}
