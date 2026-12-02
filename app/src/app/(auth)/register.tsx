import { yupResolver } from '@hookform/resolvers/yup'
import { router } from 'expo-router'
import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { View } from 'react-native'
import { FormTextField } from '@/components/form/FormTextField'
import { AlertBanner, Button, Header, Screen, Text } from '@/components/ui'
import { credentialsSchema, type CredentialsForm } from '@/schemas/auth.schema'
import { useAuthStore } from '@/store/auth.store'

/** Paso previo al onboarding: correo y contraseña de la nueva cuenta. */
export default function RegisterScreen() {
  const { startRegistration, loading, error, clearError } = useAuthStore()
  const { control, handleSubmit, formState } = useForm<CredentialsForm>({
    resolver: yupResolver(credentialsSchema),
    mode: 'onTouched',
    reValidateMode: 'onChange',
    defaultValues: { email: '', password: '', confirmPassword: '' },
  })

  useEffect(() => clearError, [clearError])

  const onSubmit = handleSubmit(async ({ email, password }) => {
    const ok = await startRegistration({ email, password })
    if (ok) router.push('/personal-data')
  })

  return (
    <Screen
      background="white"
      edges={['top', 'bottom']}
      header={<Header title="Crea tu cuenta" fallbackHref="/login" />}
      footer={<Button title="Continuar" onPress={onSubmit} loading={loading} disabled={!formState.isValid} testID="register-continue" />}
    >
      <Text className="mb-6 text-center text-sm text-ink-900">
        Crea tu cuenta para <Text className="font-bold">empezar a cambiar</Text>
      </Text>
      <View className="gap-4">
        <FormTextField
          control={control}
          name="email"
          label="Correo electrónico"
          placeholder="Escribe tu correo"
          keyboardType="email-address"
          autoCapitalize="none"
          autoComplete="email"
          apiError={error?.data.name === 'DUPLICATE_EMAIL' ? error.data.message : null}
        />
        <FormTextField
          control={control}
          name="password"
          label="Contraseña"
          placeholder="Mínimo 8 caracteres con letras y números"
          secureTextEntry
          autoComplete="new-password"
        />
        <FormTextField
          control={control}
          name="confirmPassword"
          label="Confirma tu contraseña"
          placeholder="Vuelve a escribir tu contraseña"
          secureTextEntry
          autoComplete="new-password"
        />
        {error && error.data.name !== 'DUPLICATE_EMAIL' ? (
          <AlertBanner title={error.data.title} message={error.data.message} onDismiss={clearError} />
        ) : null}
      </View>
    </Screen>
  )
}
