import { View } from 'react-native'
import { Illustration } from '@/components/illustrations/Illustration'
import { Header, Screen, Text } from '@/components/ui'

/** Programa de beneficios (fuera del alcance del reto). */
export default function KoinksScreen() {
  return (
    <Screen header={<Header title="Koinks" back={false} />}>
      <View className="flex-1 items-center justify-center py-16">
        <Illustration kind="celebrate" size={96} />
        <Text className="mt-6 text-sm font-bold text-ink-900">Muy pronto</Text>
        <Text className="mt-1 text-center text-xs text-ink-500">Acumula Koins con cada operación y canjéalos por beneficios.</Text>
      </View>
    </Screen>
  )
}
