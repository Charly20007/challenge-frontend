import { Ionicons } from '@expo/vector-icons'
import { useState } from 'react'
import { FlatList, Modal, Pressable, Text, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { colors } from '@/constants/theme'
import { FieldError } from './FieldError'

export interface SelectOption {
  value: string
  label: string
  description?: string
}

interface SelectFieldProps {
  label: string
  value: string
  options: SelectOption[]
  onChange: (value: string) => void
  onBlur?: () => void
  placeholder?: string
  error?: string | null
  className?: string
}

/** Selector con hoja inferior (bottom sheet) para listas como bancos u orígenes de fondos. */
export function SelectField({ label, value, options, onChange, onBlur, placeholder = 'Selecciona una opción', error, className = '' }: SelectFieldProps) {
  const [open, setOpen] = useState(false)
  const insets = useSafeAreaInsets()
  const selected = options.find((o) => o.value === value)

  function close() {
    setOpen(false)
    onBlur?.()
  }

  return (
    <View className={className}>
      <Text className="mb-1.5 text-xs font-semibold text-ink-700">{label}</Text>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={label}
        accessibilityValue={{ text: selected?.label ?? placeholder }}
        onPress={() => setOpen(true)}
        className={`h-14 flex-row items-center justify-between rounded-2xl border-2 bg-white px-4 ${error ? 'border-danger-600' : 'border-ink-100'}`}
      >
        <Text numberOfLines={1} className={`flex-1 text-base ${selected ? 'text-ink-900' : 'text-ink-300'}`}>
          {selected?.label ?? placeholder}
        </Text>
        <Ionicons name="chevron-down" size={18} color={colors.ink500} />
      </Pressable>
      <FieldError message={error} />

      <Modal visible={open} transparent animationType="slide" onRequestClose={close}>
        <Pressable className="flex-1 bg-ink-900/50" onPress={close} accessibilityLabel="Cerrar selector" />
        <View className="max-h-[70%] rounded-t-3xl bg-white pt-3" style={{ paddingBottom: insets.bottom + 12 }}>
          <View className="mb-2 h-1 w-10 self-center rounded-full bg-ink-100" />
          <Text className="px-5 pb-3 text-lg font-extrabold text-ink-900">{label}</Text>
          <FlatList
            data={options}
            keyExtractor={(item) => item.value}
            renderItem={({ item }) => {
              const active = item.value === value
              return (
                <Pressable
                  accessibilityRole="button"
                  accessibilityState={{ selected: active }}
                  onPress={() => {
                    onChange(item.value)
                    close()
                  }}
                  className={`mx-3 flex-row items-center justify-between rounded-2xl px-4 py-4 ${active ? 'bg-mint-100' : 'active:bg-ink-50'}`}
                >
                  <View className="flex-1">
                    <Text className="text-base font-semibold text-ink-900">{item.label}</Text>
                    {item.description ? <Text className="mt-0.5 text-xs text-ink-500">{item.description}</Text> : null}
                  </View>
                  {active ? <Ionicons name="checkmark-circle" size={22} color={colors.mint600} /> : null}
                </Pressable>
              )
            }}
          />
        </View>
      </Modal>
    </View>
  )
}
