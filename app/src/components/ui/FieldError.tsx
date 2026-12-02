import { Ionicons } from '@expo/vector-icons'
import { Text, View } from 'react-native'
import Animated, { FadeInDown, FadeOut } from 'react-native-reanimated'
import { colors } from '@/constants/theme'

export function FieldError({ message }: { message?: string | null }) {
  if (!message) return null
  return (
    <Animated.View entering={FadeInDown.duration(180)} exiting={FadeOut.duration(120)}>
      <View className="mt-1.5 flex-row items-center gap-1">
        <Ionicons name="alert-circle" size={14} color={colors.danger600} />
        <Text accessibilityRole="alert" className="flex-1 text-xs font-medium text-danger-600">
          {message}
        </Text>
      </View>
    </Animated.View>
  )
}
