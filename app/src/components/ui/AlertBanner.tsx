import { Ionicons } from '@expo/vector-icons'
import type { ReactNode } from 'react'
import { Pressable, View } from 'react-native'
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated'
import { colors } from '@/constants/theme'
import { Text } from './Text'

type Variant = 'error' | 'info' | 'warning' | 'success'

interface AlertBannerProps {
  title?: string
  message: ReactNode
  variant?: Variant
  onDismiss?: () => void
  className?: string
}

const STYLES: Record<Variant, { box: string; text: string; color: string }> = {
  error: { box: 'bg-danger-100', text: 'text-danger-600', color: colors.danger600 },
  info: { box: 'bg-info-100', text: 'text-info-700', color: colors.info700 },
  warning: { box: 'bg-warn-100', text: 'text-warn-700', color: colors.warn700 },
  success: { box: 'bg-mint-100', text: 'text-ink-900', color: colors.mint600 },
}

/** Avisos del Figma: azul (información), naranja (advertencia) y rojo (errores de API). */
export function AlertBanner({ title, message, variant = 'error', onDismiss, className = '' }: AlertBannerProps) {
  const style = STYLES[variant]
  return (
    <Animated.View entering={FadeIn.duration(200)} exiting={FadeOut.duration(150)}>
      <View
        accessibilityRole={variant === 'error' ? 'alert' : 'summary'}
        className={`flex-row items-center gap-2 rounded-lg px-3 py-2.5 ${style.box} ${className}`}
      >
        <Ionicons name="information-circle-outline" size={18} color={style.color} />
        <View className="flex-1">
          {title ? <Text className={`text-[11px] font-bold ${style.text}`}>{title}</Text> : null}
          {typeof message === 'string' ? <Text className={`text-[11px] ${style.text}`}>{message}</Text> : message}
        </View>
        {onDismiss ? (
          <Pressable accessibilityRole="button" accessibilityLabel="Cerrar alerta" onPress={onDismiss} hitSlop={8}>
            <Ionicons name="close" size={16} color={style.color} />
          </Pressable>
        ) : null}
      </View>
    </Animated.View>
  )
}
