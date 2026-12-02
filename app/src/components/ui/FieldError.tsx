import Animated, { FadeInDown, FadeOut } from 'react-native-reanimated'
import { Text } from './Text'

export function FieldError({ message }: { message?: string | null }) {
  if (!message) return null
  return (
    <Animated.View entering={FadeInDown.duration(180)} exiting={FadeOut.duration(120)}>
      <Text accessibilityRole="alert" className="mt-1 text-[11px] text-danger-600">
        {message}
      </Text>
    </Animated.View>
  )
}
