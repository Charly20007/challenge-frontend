import * as Haptics from 'expo-haptics'
import type { ReactNode } from 'react'
import { ActivityIndicator, Pressable, Text, View } from 'react-native'
import { colors } from '@/constants/theme'

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger'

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
  ghost: 'bg-transparent',
  danger: 'bg-danger-100',
}

const LABEL: Record<Variant, string> = {
  primary: 'text-ink-900',
  secondary: 'text-white',
  ghost: 'text-ink-700',
  danger: 'text-danger-600',
}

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
      className={`h-14 flex-row items-center justify-center rounded-2xl px-6 active:opacity-80 ${CONTAINER[variant]} ${inactive ? 'opacity-50' : ''} ${className}`}
    >
      {loading ? (
        <ActivityIndicator color={variant === 'secondary' ? colors.white : colors.ink900} />
      ) : (
        <View className="flex-row items-center gap-2">
          {icon}
          <Text className={`text-base font-bold ${LABEL[variant]}`}>{title}</Text>
        </View>
      )}
    </Pressable>
  )
}
