import { Ionicons } from '@expo/vector-icons'
import { useState, type ComponentRef, type ReactNode, type Ref } from 'react'
import { Pressable, TextInput, View, type TextInputProps } from 'react-native'
import { colors, fonts } from '@/constants/theme'
import { FieldError } from './FieldError'
import { Text } from './Text'

export interface TextFieldProps extends Omit<TextInputProps, 'onChangeText' | 'value'> {
  label?: string
  value: string
  onChangeText: (value: string) => void
  error?: string | null
  hint?: string
  /** Transforma lo que se escribe (p. ej. solo dígitos). */
  formatter?: (value: string) => string
  right?: ReactNode
  className?: string
  ref?: Ref<ComponentRef<typeof TextInput>>
}

/** Campo de texto del Figma: label pequeño, borde gris de 1px y esquinas de 8px. */
export function TextField({
  label,
  value,
  onChangeText,
  error,
  hint,
  formatter,
  secureTextEntry,
  right,
  className = '',
  onFocus,
  onBlur,
  ref,
  accessibilityLabel,
  ...props
}: TextFieldProps) {
  const [focused, setFocused] = useState(false)
  const [hidden, setHidden] = useState(true)

  const border = error ? 'border-danger-600' : focused ? 'border-mint-600' : 'border-ink-200'

  return (
    <View className={className}>
      {label ? <Text className="mb-1.5 text-xs text-ink-700">{label}</Text> : null}
      <View className={`h-11 flex-row items-center rounded-field border bg-white px-3 ${border}`}>
        <TextInput
          ref={ref}
          accessibilityLabel={accessibilityLabel ?? label}
          accessibilityHint={hint}
          value={value}
          onChangeText={(text) => onChangeText(formatter ? formatter(text) : text)}
          secureTextEntry={secureTextEntry && hidden}
          placeholderTextColor={colors.ink300}
          style={{ fontFamily: fonts.regular }}
          className="h-full flex-1 text-[13px] text-ink-900"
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
            <Ionicons name={hidden ? 'eye-outline' : 'eye-off-outline'} size={18} color={colors.ink700} />
          </Pressable>
        ) : null}
        {right}
      </View>
      {hint && !error ? <Text className="mt-1 text-[11px] text-ink-500">{hint}</Text> : null}
      <FieldError message={error} />
    </View>
  )
}
