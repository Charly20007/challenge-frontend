import { Redirect, router } from 'expo-router'
import { View } from 'react-native'
import Animated, { FadeInUp, ZoomIn } from 'react-native-reanimated'
import { Illustration } from '@/components/illustrations/Illustration'
import { Button, Screen, Text } from '@/components/ui'
import { useOperationStore } from '@/store/operation.store'
import { formatMoney } from '@/utils/format'

/** "¡Constancia enviada!" del Figma. */
export default function OperationSuccessScreen() {
  const operation = useOperationStore((s) => s.operation)
  if (!operation) return <Redirect href="/" />

  function finish() {
    router.dismissTo('/')
    useOperationStore.getState().reset()
  }

  return (
    <Screen edges={['top', 'bottom']} footer={<Button title="Volver a inicio" onPress={finish} testID="operation-finish" />}>
      <Animated.View entering={FadeInUp.duration(300)}>
        <View className="rounded-lg bg-white px-5 py-5">
          <Animated.View entering={ZoomIn.springify().damping(12)} style={{ alignItems: 'center' }}>
            <Illustration kind="celebrate" size={84} />
          </Animated.View>
          <Text accessibilityRole="header" className="mt-4 border-b border-ink-200 pb-3 text-center text-base font-bold text-ink-900">
            ¡Constancia enviada!
          </Text>
          <View className="mt-3 gap-2">
            <View>
              <Text className="text-xs font-bold text-ink-900">Código Kambista</Text>
              <Text testID="operation-code" className="text-sm font-bold text-ink-900">
                {operation.id}
              </Text>
              <Text className="mt-0.5 text-[11px] text-ink-700">*Usa tu código para dar seguimiento a tu operación.</Text>
            </View>
            <View>
              <Text className="text-xs font-bold text-ink-900">Monto a recibir</Text>
              <Text className="text-sm font-bold text-ink-900">{formatMoney(operation.quote.exchange, operation.quote.destinationCurrency)}</Text>
            </View>
            <View>
              <Text className="text-xs font-bold text-ink-900">Tiempo estimado de espera</Text>
              <Text className="text-sm font-bold text-ink-900">{operation.estimatedTime}</Text>
            </View>
          </View>
        </View>
      </Animated.View>

      <Animated.View entering={FadeInUp.delay(200)} style={{ marginTop: 12 }}>
        <View className="items-center rounded-lg bg-[#F6B3C7] px-4 py-3">
          <Text className="text-xs font-bold text-ink-900">
            Disfruta de <Text className="rounded bg-[#FFD84D] font-bold text-ink-900"> descuentos </Text>
          </Text>
          <Text className="text-xs font-bold text-white">en los mejores comercios</Text>
        </View>
      </Animated.View>

      <Text className="mt-4 text-center text-[11px] text-ink-700">
        Verificaremos tu operación. Puedes ver su estado en &quot;Mis operaciones&quot;.
      </Text>
    </Screen>
  )
}
