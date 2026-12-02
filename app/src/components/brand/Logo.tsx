import { Text, View } from 'react-native'

export function Logo({ dark = false, size = 'md' }: { dark?: boolean; size?: 'md' | 'lg' }) {
  const box = size === 'lg' ? 'h-12 w-12 rounded-2xl' : 'h-9 w-9 rounded-xl'
  const letter = size === 'lg' ? 'text-2xl' : 'text-lg'
  const word = size === 'lg' ? 'text-3xl' : 'text-xl'
  return (
    <View accessibilityLabel="Kambista" className="flex-row items-center gap-2">
      <View className={`items-center justify-center ${box} ${dark ? 'bg-mint-500' : 'bg-ink-900'}`}>
        <Text className={`font-extrabold ${letter} ${dark ? 'text-ink-900' : 'text-mint-500'}`}>K</Text>
      </View>
      <Text className={`font-extrabold tracking-tight ${word} ${dark ? 'text-white' : 'text-ink-900'}`}>kambista</Text>
    </View>
  )
}
