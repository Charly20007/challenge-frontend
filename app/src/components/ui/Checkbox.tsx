import { Ionicons } from '@expo/vector-icons'
import type { ReactNode } from 'react'
import { Pressable, View } from 'react-native'
import { colors } from '@/constants/theme'
import { FieldError } from './FieldError'
import { Text } from './Text'

interface CheckboxProps {
  label: ReactNode
  accessibilityLabel?: string
  checked: boolean
  onChange: (checked: boolean) => void
  error?: string | null
}

export function Checkbox({ label, accessibilityLabel, checked, onChange, error }: CheckboxProps) {
  return (
    <View>
      <Pressable
        accessibilityRole="checkbox"
        accessibilityState={{ checked }}
        accessibilityLabel={accessibilityLabel ?? (typeof label === 'string' ? label : undefined)}
        onPress={() => onChange(!checked)}
        hitSlop={6}
        className="flex-row items-start gap-2"
      >
        <View
          className={`mt-px h-4 w-4 items-center justify-center rounded border ${
            checked ? 'border-ink-900 bg-ink-900' : error ? 'border-danger-600' : 'border-ink-300'
          }`}
        >
          {checked ? <Ionicons name="checkmark" size={12} color={colors.white} /> : null}
        </View>
        {typeof label === 'string' ? <Text className="flex-1 text-[11px] text-ink-700">{label}</Text> : <View className="flex-1">{label}</View>}
      </Pressable>
      <FieldError message={error} />
    </View>
  )
}
