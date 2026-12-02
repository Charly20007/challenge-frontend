import { yupResolver } from '@hookform/resolvers/yup'
import { router } from 'expo-router'
import { useEffect, useMemo } from 'react'
import { Controller, useForm, useWatch } from 'react-hook-form'
import { View } from 'react-native'
import { FormTextField } from '@/components/form/FormTextField'
import { AlertBanner, Button, Checkbox, Header, Screen, SegmentedControl } from '@/components/ui'
import { buildRegisterSchema, type RegisterForm } from '@/schemas/auth.schema'
import { useAuthStore } from '@/store/auth.store'
import type { DocumentType } from '@/types/auth'
import { maskDate, onlyDigits } from '@/utils/format'
import { DOCUMENT_RULES } from '@/utils/validation'

const DOCUMENT_OPTIONS: { value: DocumentType; label: string }[] = [
  { value: 'DNI', label: 'DNI' },
  { value: 'CE', label: 'CE' },
  { value: 'PASAPORTE', label: 'Pasaporte' },
]

export default function RegisterScreen() {
  const { register, loading, error, clearError } = useAuthStore()
  const schema = useMemo(() => buildRegisterSchema(), [])
  const { control, handleSubmit, setValue, getFieldState, formState } = useForm<RegisterForm>({
    resolver: yupResolver(schema),
    mode: 'onTouched',
    reValidateMode: 'onChange',
    defaultValues: {
      firstName: '',
      lastName: '',
      documentType: 'DNI',
      documentNumber: '',
      birthDate: '',
      phone: '',
      email: '',
      password: '',
      acceptTerms: false,
    },
  })

  const documentType = useWatch({ control, name: 'documentType' })
  const [documentNumber, phone, email] = useWatch({ control, name: ['documentNumber', 'phone', 'email'] })
  const documentRule = DOCUMENT_RULES[documentType]

  useEffect(() => clearError, [clearError])

  // Al corregir el dato rechazado por la API, se oculta el error
  useEffect(() => {
    if (error) clearError()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [documentNumber, phone, email])

  const apiFieldError = (name: 'DUPLICATE_DNI' | 'INVALID_PHONE' | 'DUPLICATE_EMAIL') =>
    error?.data.name === name ? error.data.message : null

  const onSubmit = handleSubmit(async ({ acceptTerms: _acceptTerms, ...payload }) => {
    const ok = await register(payload)
    if (ok) router.replace('/onboarding/success')
  })

  return (
    <Screen
      edges={['top']}
      footer={<Button title="Crear cuenta" onPress={onSubmit} loading={loading} testID="register-submit" />}
    >
      <Header fallbackHref="/login" title="Completa tus datos personales" subtitle="Los necesitamos para validar tu identidad y registrar tus operaciones." />

      <View className="gap-5">
        <FormTextField control={control} name="firstName" label="Nombres" placeholder="Ej. María José" autoComplete="given-name" />
        <FormTextField control={control} name="lastName" label="Apellidos" placeholder="Ej. Pérez Gómez" autoComplete="family-name" />

        <Controller
          control={control}
          name="documentType"
          render={({ field: { value, onChange } }) => (
            <SegmentedControl
              label="Tipo de documento"
              value={value}
              options={DOCUMENT_OPTIONS}
              onChange={(type) => {
                onChange(type)
                setValue('documentNumber', '', { shouldValidate: getFieldState('documentNumber').isTouched })
              }}
            />
          )}
        />
        <FormTextField
          control={control}
          name="documentNumber"
          label="Número de documento"
          placeholder={documentType === 'PASAPORTE' ? '8 a 15 caracteres' : `${documentRule.maxLength} dígitos`}
          keyboardType={documentType === 'PASAPORTE' ? 'default' : 'number-pad'}
          autoCapitalize="characters"
          formatter={(v) =>
            documentType === 'PASAPORTE' ? v.replace(/[^a-zA-Z0-9]/g, '').toUpperCase().slice(0, 15) : onlyDigits(v, documentRule.maxLength)
          }
          apiError={apiFieldError('DUPLICATE_DNI')}
        />
        <FormTextField
          control={control}
          name="birthDate"
          label="Fecha de nacimiento"
          placeholder="DD/MM/AAAA"
          keyboardType="number-pad"
          formatter={maskDate}
        />
        <FormTextField
          control={control}
          name="phone"
          label="Celular"
          placeholder="9 dígitos"
          keyboardType="phone-pad"
          formatter={(v) => onlyDigits(v, 9)}
          autoComplete="tel"
          apiError={apiFieldError('INVALID_PHONE')}
        />
        <FormTextField
          control={control}
          name="email"
          label="Correo electrónico"
          placeholder="tucorreo@ejemplo.com"
          keyboardType="email-address"
          autoCapitalize="none"
          autoComplete="email"
          apiError={apiFieldError('DUPLICATE_EMAIL')}
        />
        <FormTextField
          control={control}
          name="password"
          label="Contraseña"
          placeholder="Mínimo 8 caracteres con letras y números"
          secureTextEntry
          autoComplete="new-password"
        />
        <Controller
          control={control}
          name="acceptTerms"
          render={({ field: { value, onChange }, fieldState }) => (
            <Checkbox
              label="Acepto los términos y condiciones y la política de privacidad."
              checked={value}
              onChange={onChange}
              error={fieldState.error?.message ?? (formState.isSubmitted && !value ? 'Debes aceptar los términos y condiciones' : null)}
            />
          )}
        />

        {error ? <AlertBanner title={error.data.title} message={error.data.message} onDismiss={clearError} /> : null}
      </View>
    </Screen>
  )
}
