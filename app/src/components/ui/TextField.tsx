import { useState, type ComponentRef, type Ref } from 'react'
import { Pressable, Text, TextInput, View, type TextInputProps } from 'react-native'
import { colors } from '@/constants/theme'
import { FieldError } from './FieldError'

export interface TextFieldProps extends Omit<TextInputProps, 'onChangeText' | 'value'> {
  label: string
  value: string
  onChangeText: (value: string) => void
  error?: string | null
  hint?: string
  /** Transforma lo que se escribe (p. ej. solo dígitos). */
  formatter?: (value: string) => string
  className?: string
  ref?: Ref<ComponentRef<typeof TextInput>>
}

export function TextField({
  label,
  value,
  onChangeText,
  error,
  hint,
  formatter,
  secureTextEntry,
  className = '',
  onFocus,
  onBlur,
  ref,
  ...props
}: TextFieldProps) {
  const [focused, setFocused] = useState(false)
  const [hidden, setHidden] = useState(true)

  const border = error ? 'border-danger-600' : focused ? 'border-mint-500' : 'border-ink-100'

  return (
    <View className={className}>
      <Text className="mb-1.5 text-xs font-semibold text-ink-700">{label}</Text>
      <View className={`h-14 flex-row items-center rounded-2xl border-2 bg-white px-4 ${border}`}>
        <TextInput
          ref={ref}
          accessibilityLabel={label}
          accessibilityHint={hint}
          value={value}
          onChangeText={(text) => onChangeText(formatter ? formatter(text) : text)}
          secureTextEntry={secureTextEntry && hidden}
          placeholderTextColor={colors.ink300}
          className="h-full flex-1 text-base text-ink-900"
          onFocus={(e) => {
            setFocused(true)
            onFocus?.(e)
          }}
          onBlur={(e) => {
            setFocused(false)
            onBlur?.(e)
          }}
          {...props}
        />
        {secureTextEntry ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={hidden ? 'Mostrar contraseña' : 'Ocultar contraseña'}
            onPress={() => setHidden((v) => !v)}
            hitSlop={8}
          >
            <Text className="text-xs font-bold text-ink-500">{hidden ? 'Ver' : 'Ocultar'}</Text>
          </Pressable>
        ) : null}
      </View>
      {hint && !error ? <Text className="mt-1.5 text-xs text-ink-500">{hint}</Text> : null}
      <FieldError message={error} />
    </View>
  )
}
