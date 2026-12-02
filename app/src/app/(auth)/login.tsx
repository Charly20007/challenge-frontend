import { yupResolver } from '@hookform/resolvers/yup'
import { Link } from 'expo-router'
import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { Pressable, Text, View } from 'react-native'
import { Logo } from '@/components/brand/Logo'
import { FormTextField } from '@/components/form/FormTextField'
import { AlertBanner, Button, Card, Screen } from '@/components/ui'
import { loginSchema, type LoginForm } from '@/schemas/auth.schema'
import { DEMO_USER } from '@/services/auth.service'
import { useAuthStore } from '@/store/auth.store'

export default function LoginScreen() {
  const { login, loading, error, clearError } = useAuthStore()
  const { control, handleSubmit, setValue } = useForm<LoginForm>({
    resolver: yupResolver(loginSchema),
    mode: 'onTouched',
    reValidateMode: 'onChange',
    defaultValues: { email: '', password: '' },
  })

  useEffect(() => clearError, [clearError])

  // Al iniciar sesión, Stack.Protected redirige automáticamente a las rutas privadas
  const onSubmit = handleSubmit((values) => login(values))

  function fillDemo() {
    setValue('email', DEMO_USER.email, { shouldValidate: true })
    setValue('password', DEMO_USER.password, { shouldValidate: true })
  }

  return (
    <Screen dark edges={['top', 'bottom']}>
      <View className="mb-10 mt-6">
        <Logo dark size="lg" />
        <Text className="mt-8 text-3xl font-extrabold leading-tight text-white">
          Cambia dólares y soles <Text className="text-mint-500">al mejor precio</Text>
        </Text>
      </View>

      <Card className="gap-5">
        <View>
          <Text accessibilityRole="header" className="text-2xl font-extrabold text-ink-900">
            Inicia sesión
          </Text>
          <Text className="mt-1 text-sm text-ink-500">Ingresa a tu cuenta para empezar a cambiar.</Text>
        </View>

        <FormTextField
          control={control}
          name="email"
          label="Correo electrónico"
          placeholder="tucorreo@ejemplo.com"
          keyboardType="email-address"
          autoCapitalize="none"
          autoComplete="email"
          textContentType="emailAddress"
          returnKeyType="next"
        />
        <FormTextField
          control={control}
          name="password"
          label="Contraseña"
          placeholder="Ingresa tu contraseña"
          secureTextEntry
          autoComplete="current-password"
          textContentType="password"
          returnKeyType="done"
          onSubmitEditing={() => void onSubmit()}
        />

        {error ? <AlertBanner title={error.data.title} message={error.data.message} onDismiss={clearError} /> : null}

        <Button title="Iniciar sesión" onPress={onSubmit} loading={loading} testID="login-submit" />

        <View className="flex-row justify-center gap-1">
          <Text className="text-sm text-ink-500">¿Aún no tienes cuenta?</Text>
          <Link href="/register" asChild>
            <Pressable accessibilityRole="link">
              <Text className="text-sm font-bold text-ink-900 underline">Regístrate</Text>
            </Pressable>
          </Link>
        </View>
      </Card>

      <Pressable accessibilityRole="button" onPress={fillDemo} className="mt-6 rounded-2xl border border-ink-700 p-4">
        <Text className="text-xs font-bold uppercase tracking-widest text-mint-500">Cuenta de prueba</Text>
        <Text className="mt-1 text-sm text-ink-300">
          {DEMO_USER.email} · {DEMO_USER.password}
        </Text>
        <Text className="mt-2 text-xs font-semibold text-white underline">Toca para completar</Text>
      </Pressable>
    </Screen>
  )
}
