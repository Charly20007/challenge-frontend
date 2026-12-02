import * as Haptics from 'expo-haptics'
import type { ReactNode } from 'react'
import { ActivityIndicator, Pressable, View } from 'react-native'
import { colors } from '@/constants/theme'
import { Text } from './Text'

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'

interface ButtonProps {
  title: string
  onPress?: () => void
  variant?: Variant
  loading?: boolean
  disabled?: boolean
  icon?: ReactNode
  className?: string
  testID?: string
}

const CONTAINER: Record<Variant, string> = {
  primary: 'bg-mint-500',
  secondary: 'bg-ink-900',
  outline: 'border border-ink-900 bg-white',
  ghost: 'bg-transparent',
  danger: 'border border-danger-600 bg-white',
}

const LABEL: Record<Variant, string> = {
  primary: 'text-ink-900',
  secondary: 'text-white',
  outline: 'text-ink-900',
  ghost: 'text-ink-700',
  danger: 'text-danger-600',
}

/** Botón del Figma: 48px, esquinas de 8px y texto en mayúsculas. */
export function Button({ title, onPress, variant = 'primary', loading, disabled, icon, className = '', testID }: ButtonProps) {
  const inactive = disabled || loading

  function handlePress() {
    void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)
    onPress?.()
  }

  return (
    <Pressable
      testID={testID}
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityState={{ disabled: !!inactive, busy: !!loading }}
      disabled={inactive}
      onPress={handlePress}
      className={`h-12 flex-row items-center justify-center rounded-lg px-6 active:opacity-80 ${CONTAINER[variant]} ${
        disabled && !loading ? 'opacity-50' : ''
      } ${className}`}
    >
      {loading ? (
        <ActivityIndicator color={variant === 'secondary' ? colors.white : colors.ink900} />
      ) : (
        <View className="flex-row items-center gap-2">
          {icon}
          <Text className={`text-[13px] font-medium uppercase ${LABEL[variant]}`}>{title}</Text>
        </View>
      )}
    </Pressable>
  )
}
