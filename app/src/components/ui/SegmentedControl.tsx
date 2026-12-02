import { Pressable, Text, View } from 'react-native'
import { FieldError } from './FieldError'

interface SegmentedControlProps<T extends string> {
  label: string
  value: T | undefined
  options: { value: T; label: string }[]
  onChange: (value: T) => void
  error?: string | null
}

export function SegmentedControl<T extends string>({ label, value, options, onChange, error }: SegmentedControlProps<T>) {
  return (
    <View>
      <Text className="mb-1.5 text-xs font-semibold text-ink-700">{label}</Text>
      <View accessibilityRole="radiogroup" accessibilityLabel={label} className="flex-row gap-3">
        {options.map((option) => {
          const active = option.value === value
          return (
            <Pressable
              key={option.value}
              accessibilityRole="radio"
              accessibilityState={{ checked: active }}
              accessibilityLabel={option.label}
              onPress={() => onChange(option.value)}
              className={`h-14 flex-1 flex-row items-center justify-center gap-2 rounded-2xl border-2 ${active ? 'border-mint-500 bg-mint-100' : 'border-ink-100 bg-white'}`}
            >
              <View className={`h-4 w-4 items-center justify-center rounded-full border-2 ${active ? 'border-mint-600' : 'border-ink-300'}`}>
                {active ? <View className="h-2 w-2 rounded-full bg-mint-600" /> : null}
              </View>
              <Text className="text-sm font-semibold text-ink-900">{option.label}</Text>
            </Pressable>
          )
        })}
      </View>
      <FieldError message={error} />
    </View>
  )
}
