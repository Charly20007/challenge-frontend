import { View } from 'react-native'
import { Text } from '@/components/ui/Text'

/** Marca de Kambista simplificada (isotipo "K" + nombre), según el Figma. */
export function Logo({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const box = { sm: 'h-5 w-5', md: 'h-7 w-7', lg: 'h-9 w-9' }[size]
  const letter = { sm: 'text-sm', md: 'text-xl', lg: 'text-2xl' }[size]
  const word = { sm: 'text-sm', md: 'text-lg', lg: 'text-2xl' }[size]
  return (
    <View accessibilityLabel="Kambista" className="flex-row items-center gap-1.5">
      <View className={`items-center justify-center ${box}`}>
        <Text className={`font-extrabold text-[#1FB4E6] ${letter}`}>K</Text>
      </View>
      <Text className={`font-bold text-ink-900 ${word}`}>Kambista</Text>
    </View>
  )
}
