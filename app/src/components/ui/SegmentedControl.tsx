import { Pressable, View } from 'react-native'
import { FieldError } from './FieldError'
import { Text } from './Text'

interface SegmentedControlProps<T extends string> {
  label?: string
  value: T | undefined
  options: { value: T; label: string }[]
  onChange: (value: T) => void
  error?: string | null
}

/** Botones de opción del Figma (p. ej. SOLES / DÓLARES): el activo va en azul oscuro. */
export function SegmentedControl<T extends string>({ label, value, options, onChange, error }: SegmentedControlProps<T>) {
  return (
    <View>
      {label ? <Text className="mb-1.5 text-xs text-ink-700">{label}</Text> : null}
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
              className={`h-9 flex-1 items-center justify-center rounded-md border ${active ? 'border-ink-900 bg-ink-900' : 'border-ink-900 bg-white'}`}
            >
              <Text className={`text-[11px] font-medium uppercase ${active ? 'text-white' : 'text-ink-900'}`}>{option.label}</Text>
            </Pressable>
          )
        })}
      </View>
      <FieldError message={error} />
    </View>
  )
}
