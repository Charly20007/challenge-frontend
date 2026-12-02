import { Ionicons } from '@expo/vector-icons'
import { useState, type ReactNode } from 'react'
import { FlatList, Pressable, View } from 'react-native'
import { colors } from '@/constants/theme'
import { BottomSheet } from './BottomSheet'
import { FieldError } from './FieldError'
import { Text } from './Text'

export interface SelectOption {
  value: string
  label: string
  description?: string
  icon?: ReactNode
}

interface SelectFieldProps {
  label?: string
  /** Título de la hoja inferior (por defecto, el label). */
  sheetTitle?: string
  value: string
  options: SelectOption[]
  onChange: (value: string) => void
  onBlur?: () => void
  placeholder?: string
  error?: string | null
  className?: string
  /** Contenido extra al final de la lista (p. ej. "Agregar cuenta"). */
  footer?: (close: () => void) => ReactNode
  testID?: string
}

export function SelectField({
  label,
  sheetTitle,
  value,
  options,
  onChange,
  onBlur,
  placeholder = 'Selecciona',
  error,
  className = '',
  footer,
  testID,
}: SelectFieldProps) {
  const [open, setOpen] = useState(false)
  const selected = options.find((o) => o.value === value)

  function close() {
    setOpen(false)
    onBlur?.()
  }

  return (
    <View className={className}>
      {label ? <Text className="mb-1.5 text-xs text-ink-700">{label}</Text> : null}
      <Pressable
        testID={testID}
        accessibilityRole="button"
        accessibilityLabel={label ?? sheetTitle}
        accessibilityValue={{ text: selected?.label ?? placeholder }}
        onPress={() => setOpen(true)}
        className={`h-11 flex-row items-center gap-2 rounded-field border bg-white px-3 ${error ? 'border-danger-600' : 'border-ink-200'}`}
      >
        {selected?.icon}
        <Text numberOfLines={1} className={`flex-1 text-[13px] ${selected ? 'text-ink-900' : 'text-ink-300'}`}>
          {selected?.label ?? placeholder}
        </Text>
        <Ionicons name="chevron-down" size={16} color={colors.ink700} />
      </Pressable>
      <FieldError message={error} />

      <BottomSheet visible={open} title={sheetTitle ?? label} onClose={close}>
        <FlatList
          data={options}
          keyExtractor={(item) => item.value}
          ItemSeparatorComponent={() => <View className="mx-5 h-px bg-ink-100" />}
          renderItem={({ item }) => {
            const active = item.value === value
            return (
              <Pressable
                accessibilityRole="button"
                accessibilityState={{ selected: active }}
                accessibilityLabel={item.label}
                onPress={() => {
                  onChange(item.value)
                  close()
                }}
                className={`flex-row items-center gap-3 px-5 py-3 ${active ? 'bg-mint-100' : 'active:bg-ink-50'}`}
              >
                {item.icon}
                <View className="flex-1">
                  <Text className="text-[13px] text-ink-900">{item.label}</Text>
                  {item.description ? <Text className="mt-0.5 text-[11px] text-ink-400">{item.description}</Text> : null}
                </View>
                {active ? <Ionicons name="checkmark" size={18} color={colors.mint600} /> : null}
              </Pressable>
            )
          }}
          ListFooterComponent={footer ? <>{footer(() => setOpen(false))}</> : undefined}
        />
      </BottomSheet>
    </View>
  )
}
