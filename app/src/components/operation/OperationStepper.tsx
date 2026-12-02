import { View } from 'react-native'
import { Text } from '@/components/ui'

const STEPS = ['Completa', 'Transfiere', 'Constancia']

/** Stepper de 3 pasos del Figma: puntos unidos por una línea. */
export function OperationStepper({ current }: { current: number }) {
  return (
    <View accessibilityLabel={`Paso ${current + 1} de ${STEPS.length}: ${STEPS[current]}`} className="bg-white px-4 pb-3">
      <View className="mx-5 flex-row items-center">
        {STEPS.map((step, index) => (
          <View key={step} className={`flex-row items-center ${index < STEPS.length - 1 ? 'flex-1' : ''}`}>
            <View className={`h-2 w-2 rounded-full ${index <= current ? 'bg-ink-900' : 'bg-ink-300'}`} />
            {index < STEPS.length - 1 ? <View className={`h-px flex-1 ${index < current ? 'bg-ink-900' : 'bg-ink-300'}`} /> : null}
          </View>
        ))}
      </View>
      <View className="mt-1 flex-row justify-between">
        {STEPS.map((step, index) => (
          <Text
            key={step}
            className={`w-16 text-[10px] ${index === 0 ? 'text-left' : index === STEPS.length - 1 ? 'text-right' : 'text-center'} ${
              index <= current ? 'font-bold text-ink-900' : 'text-ink-400'
            }`}
          >
            {step}
          </Text>
        ))}
      </View>
    </View>
  )
}
