import { yupResolver } from '@hookform/resolvers/yup'
import { Link } from 'expo-router'
import { useEffect } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { Alert, Platform, Pressable, View } from 'react-native'
import { Logo } from '@/components/brand/Logo'
import { FormTextField } from '@/components/form/FormTextField'
import { AlertBanner, Button, Checkbox, Screen, Text } from '@/components/ui'
import { loginSchema, type LoginForm } from '@/schemas/auth.schema'
import { DEMO_USER } from '@/services/auth.service'
import { useAuthStore } from '@/store/auth.store'

function notAvailable() {
  const message = 'La recuperación de contraseña no está disponible en esta demo.'
  if (Platform.OS === 'web') globalThis.alert?.(message)
  else Alert.alert('¿Olvidaste tu contraseña?', message)
}

export default function LoginScreen() {
  const { login, loading, error, clearError } = useAuthStore()
  const { control, handleSubmit, setValue, formState } = useForm<LoginForm>({
    resolver: yupResolver(loginSchema),
    mode: 'onTouched',
    reValidateMode: 'onChange',
    defaultValues: { email: '', password: '', remember: false },
  })

  useEffect(() => clearError, [clearError])

  // Al iniciar sesión, Stack.Protected redirige automáticamente a las rutas privadas
  const onSubmit = handleSubmit(({ email, password }) => login({ email, password }))

  function fillDemo() {
    setValue('email', DEMO_USER.email, { shouldValidate: true })
    setValue('password', DEMO_USER.password, { shouldValidate: true })
  }

  return (
    <Screen
      background="white"
      edges={['top', 'bottom']}
      footer={
        <View className="gap-4">
          <Button title="Inicia sesión" onPress={onSubmit} loading={loading} disabled={!formState.isValid} testID="login-submit" />
          <View className="flex-row justify-center gap-1">
            <Text className="text-xs text-ink-700">¿No tienes cuenta?</Text>
            <Link href="/register" asChild>
              <Pressable accessibilityRole="link">
                <Text className="text-xs text-ink-900 underline">Regístrate aquí</Text>
              </Pressable>
            </Link>
          </View>
        </View>
      }
    >
      <View className="mb-10 mt-10 items-center gap-6">
        <Logo size="lg" />
        <Text accessibilityRole="header" className="text-base font-bold text-ink-900">
          Inicia sesión
        </Text>
      </View>

      <View className="gap-4">
        <FormTextField
          control={control}
          name="email"
          label="Correo electrónico"
          placeholder="Escribe tu correo"
          keyboardType="email-address"
          autoCapitalize="none"
          autoComplete="email"
          textContentType="emailAddress"
        />
        <FormTextField
          control={control}
          name="password"
          label="Contraseña"
          placeholder="Escribe tu contraseña"
          secureTextEntry
          autoComplete="current-password"
          textContentType="password"
          onSubmitEditing={() => void onSubmit()}
        />
        <View className="flex-row items-center justify-between">
          <Controller
            control={control}
            name="remember"
            render={({ field: { value, onChange } }) => <Checkbox label="Recordarme" checked={!!value} onChange={onChange} />}
          />
          <Pressable accessibilityRole="link" onPress={notAvailable} hitSlop={6}>
            <Text className="text-[11px] text-ink-700 underline">¿Olvidaste tu contraseña?</Text>
          </Pressable>
        </View>

        {error ? <AlertBanner title={error.data.title} message={error.data.message} onDismiss={clearError} /> : null}

        <Pressable accessibilityRole="button" onPress={fillDemo} className="mt-6 rounded-lg border border-dashed border-ink-200 p-3">
          <Text className="text-center text-[11px] text-ink-500">
            Cuenta de prueba: <Text className="font-semibold text-ink-900">{DEMO_USER.email}</Text> · {DEMO_USER.password}
          </Text>
          <Text className="mt-1 text-center text-[11px] font-semibold text-mint-700 underline">Toca para completar</Text>
        </Pressable>
      </View>
    </Screen>
  )
}
