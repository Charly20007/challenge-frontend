import { Ionicons } from '@expo/vector-icons'
import { Pressable, Text, View } from 'react-native'
import { colors } from '@/constants/theme'
import { FieldError } from './FieldError'

interface CheckboxProps {
  label: string
  checked: boolean
  onChange: (checked: boolean) => void
  error?: string | null
}

export function Checkbox({ label, checked, onChange, error }: CheckboxProps) {
  return (
    <View>
      <Pressable
        accessibilityRole="checkbox"
        accessibilityState={{ checked }}
        accessibilityLabel={label}
        onPress={() => onChange(!checked)}
        className="flex-row items-start gap-3"
      >
        <View className={`mt-0.5 h-5 w-5 items-center justify-center rounded-md border-2 ${checked ? 'border-mint-600 bg-mint-500' : error ? 'border-danger-600' : 'border-ink-300'}`}>
          {checked ? <Ionicons name="checkmark" size={14} color={colors.ink900} /> : null}
        </View>
        <Text className="flex-1 text-sm text-ink-700">{label}</Text>
      </Pressable>
      <FieldError message={error} />
    </View>
  )
}
