import { Ionicons } from '@expo/vector-icons'
import { Tabs } from 'expo-router'
import type { ColorValue } from 'react-native'
import { colors } from '@/constants/theme'

type IconName = keyof typeof Ionicons.glyphMap

const icon =
  (active: IconName, inactive: IconName) =>
  ({ focused, color, size }: { focused: boolean; color: ColorValue; size: number }) => (
    <Ionicons name={focused ? active : inactive} color={color as string} size={size} />
  )

/** Bottom Bar para navegar entre los módulos principales. */
export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.mint500,
        tabBarInactiveTintColor: colors.ink300,
        tabBarStyle: { backgroundColor: colors.ink900, borderTopWidth: 0, height: 64, paddingTop: 6 },
        tabBarLabelStyle: { fontSize: 11, fontWeight: '600', paddingBottom: 4 },
        sceneStyle: { backgroundColor: colors.ink50 },
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Cambiar', tabBarIcon: icon('swap-horizontal', 'swap-horizontal-outline') }} />
      <Tabs.Screen name="accounts" options={{ title: 'Mis cuentas', tabBarIcon: icon('card', 'card-outline') }} />
      <Tabs.Screen name="profile" options={{ title: 'Perfil', tabBarIcon: icon('person', 'person-outline') }} />
    </Tabs>
  )
}
