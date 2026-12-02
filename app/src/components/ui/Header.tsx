import { Ionicons } from '@expo/vector-icons'
import { router } from 'expo-router'
import { Pressable, Text, View } from 'react-native'
import { colors } from '@/constants/theme'

interface HeaderProps {
  title: string
  subtitle?: string
  back?: boolean
}

export function Header({ title, subtitle, back = true }: HeaderProps) {
  return (
    <View className="mb-6">
      {back && router.canGoBack() ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Volver"
          onPress={() => router.back()}
          hitSlop={10}
          className="mb-4 h-10 w-10 items-center justify-center rounded-full bg-white"
        >
          <Ionicons name="arrow-back" size={20} color={colors.ink900} />
        </Pressable>
      ) : null}
      <Text accessibilityRole="header" className="text-2xl font-extrabold text-ink-900">
        {title}
      </Text>
      {subtitle ? <Text className="mt-1.5 text-sm leading-5 text-ink-500">{subtitle}</Text> : null}
    </View>
  )
}
