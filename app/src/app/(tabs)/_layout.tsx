import { Ionicons } from '@expo/vector-icons'
import { Tabs } from 'expo-router'
import type { ColorValue } from 'react-native'
import { colors, fonts } from '@/constants/theme'

type IconName = keyof typeof Ionicons.glyphMap

const icon =
  (active: IconName, inactive: IconName) =>
  ({ focused, color }: { focused: boolean; color: ColorValue; size: number }) => (
    <Ionicons name={focused ? active : inactive} color={color as string} size={20} />
  )

/** Bottom Bar del Figma: Inicio, Historial, Cuentas, Koinks y Perfil. */
export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.ink900,
        tabBarInactiveTintColor: colors.ink400,
        tabBarStyle: { backgroundColor: colors.white, borderTopColor: colors.ink100, height: 60, paddingTop: 6 },
        tabBarLabelStyle: { fontSize: 10, fontFamily: fonts.medium, paddingBottom: 4 },
        sceneStyle: { backgroundColor: colors.ink50 },
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Inicio', tabBarIcon: icon('cash', 'cash-outline') }} />
      <Tabs.Screen name="history" options={{ title: 'Historial', tabBarIcon: icon('document-text', 'document-text-outline') }} />
      <Tabs.Screen name="accounts" options={{ title: 'Cuentas', tabBarIcon: icon('card', 'card-outline') }} />
      <Tabs.Screen name="koinks" options={{ title: 'Koinks', tabBarIcon: icon('disc', 'disc-outline') }} />
      <Tabs.Screen name="profile" options={{ title: 'Perfil', tabBarIcon: icon('person', 'person-outline') }} />
    </Tabs>
  )
}
