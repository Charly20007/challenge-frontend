import { Ionicons } from '@expo/vector-icons'
import { Pressable, Text, View } from 'react-native'
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated'
import { colors } from '@/constants/theme'

type Variant = 'error' | 'info' | 'success'

interface AlertBannerProps {
  title?: string
  message: string
  variant?: Variant
  onDismiss?: () => void
  className?: string
}

const STYLES: Record<Variant, { box: string; text: string; icon: keyof typeof Ionicons.glyphMap; color: string }> = {
  error: { box: 'border-danger-600/30 bg-danger-100', text: 'text-danger-600', icon: 'close-circle', color: colors.danger600 },
  info: { box: 'border-ink-100 bg-white', text: 'text-ink-700', icon: 'information-circle', color: colors.ink500 },
  success: { box: 'border-mint-500/40 bg-mint-100', text: 'text-ink-800', icon: 'checkmark-circle', color: colors.mint600 },
}

export function AlertBanner({ title, message, variant = 'error', onDismiss, className = '' }: AlertBannerProps) {
  const style = STYLES[variant]
  return (
    <Animated.View entering={FadeIn.duration(200)} exiting={FadeOut.duration(150)}>
      <View
        accessibilityRole={variant === 'error' ? 'alert' : 'summary'}
        className={`flex-row items-start gap-3 rounded-2xl border p-4 ${style.box} ${className}`}
      >
      <Ionicons name={style.icon} size={20} color={style.color} />
      <View className="flex-1">
        {title ? <Text className={`text-sm font-bold ${style.text}`}>{title}</Text> : null}
        <Text className={`text-sm ${style.text} ${title ? 'mt-0.5' : ''}`}>{message}</Text>
      </View>
      {onDismiss ? (
        <Pressable accessibilityRole="button" accessibilityLabel="Cerrar alerta" onPress={onDismiss} hitSlop={8}>
          <Ionicons name="close" size={18} color={style.color} />
        </Pressable>
      ) : null}
      </View>
    </Animated.View>
  )
}
