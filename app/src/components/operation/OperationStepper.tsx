import { Ionicons } from '@expo/vector-icons'
import { Text, View } from 'react-native'
import { colors } from '@/constants/theme'

const STEPS = ['Datos', 'Transferencia', 'Voucher', 'Listo']

export function OperationStepper({ current }: { current: number }) {
  return (
    <View accessibilityLabel={`Paso ${current + 1} de ${STEPS.length}: ${STEPS[current]}`} className="mb-6 flex-row items-center">
      {STEPS.map((step, index) => {
        const done = index < current
        const active = index === current
        return (
          <View key={step} className="flex-1 flex-row items-center">
            <View className="items-center">
              <View
                className={`h-8 w-8 items-center justify-center rounded-full ${done ? 'bg-mint-500' : active ? 'bg-ink-900' : 'border-2 border-ink-100 bg-white'}`}
              >
                {done ? (
                  <Ionicons name="checkmark" size={16} color={colors.ink900} />
                ) : (
                  <Text className={`text-xs font-bold ${active ? 'text-white' : 'text-ink-300'}`}>{index + 1}</Text>
                )}
              </View>
              <Text className={`mt-1 text-[10px] font-semibold ${index <= current ? 'text-ink-900' : 'text-ink-300'}`}>{step}</Text>
            </View>
            {index < STEPS.length - 1 ? <View className={`mx-1 mb-4 h-0.5 flex-1 ${done ? 'bg-mint-500' : 'bg-ink-100'}`} /> : null}
          </View>
        )
      })}
    </View>
  )
}
