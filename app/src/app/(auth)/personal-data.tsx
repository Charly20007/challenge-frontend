import { Ionicons } from '@expo/vector-icons'
import { yupResolver } from '@hookform/resolvers/yup'
import { Redirect, router } from 'expo-router'
import { useEffect, useMemo } from 'react'
import { Controller, useForm, useWatch } from 'react-hook-form'
import { Pressable, View } from 'react-native'
import { FormSelectField } from '@/components/form/FormSelectField'
import { FormTextField } from '@/components/form/FormTextField'
import { AlertBanner, Button, Checkbox, Header, Screen, SelectField, Text } from '@/components/ui'
import { colors } from '@/constants/theme'
import { buildPersonalDataSchema, type PersonalDataForm } from '@/schemas/auth.schema'
import { PREVIOUS_EXCHANGE_PLACES } from '@/services/catalog.service'
import { useAuthStore } from '@/store/auth.store'
import type { DocumentType } from '@/types/auth'
import { maskDate, onlyDigits } from '@/utils/format'
import { DOCUMENT_RULES } from '@/utils/validation'

const DOCUMENT_OPTIONS: { value: DocumentType; label: string }[] = [
  { value: 'DNI', label: 'DNI' },
  { value: 'CE', label: 'CE' },
  { value: 'PASAPORTE', label: 'Pasaporte' },
]

const PLACE_OPTIONS = PREVIOUS_EXCHANGE_PLACES.map((place) => ({ value: place, label: place }))

/** Onboarding: "Completa tus datos" del Figma. */
export default function PersonalDataScreen() {
  const { completeRegistration, cancelRegistration, pendingCredentials, loading, error, clearError } = useAuthStore()
  const schema = useMemo(() => buildPersonalDataSchema(), [])
  const { control, handleSubmit, setValue, getFieldState, formState } = useForm<PersonalDataForm>({
    resolver: yupResolver(schema),
    mode: 'onTouched',
    reValidateMode: 'onChange',
    defaultValues: {
      fullName: '',
      documentType: undefined,
      documentNumber: '',
      phone: '',
      birthDate: '',
      previousExchangePlace: '',
      acceptTerms: false,
      acceptDataPolicy: false,
    },
  })

  const documentType = useWatch({ control, name: 'documentType' })
  const [documentNumber, phone] = useWatch({ control, name: ['documentNumber', 'phone'] })
  const documentRule = documentType ? DOCUMENT_RULES[documentType] : undefined

  // Al corregir el dato rechazado por la API, se oculta el error
  useEffect(() => {
    if (error) clearError()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [documentNumber, phone])

  if (!pendingCredentials) return <Redirect href="/register" />

  const apiFieldError = (name: 'DUPLICATE_DNI' | 'INVALID_PHONE') => (error?.data.name === name ? error.data.message : null)

  function exit() {
    cancelRegistration()
    router.dismissTo('/login')
  }

  const onSubmit = handleSubmit(async ({ acceptTerms: _t, acceptDataPolicy: _d, ...data }) => {
    const ok = await completeRegistration(data)
    if (ok) router.replace('/onboarding/success')
  })

  return (
    <Screen
      background="white"
      edges={['top', 'bottom']}
      header={
        <Header
          title="Completa tus datos"
          right={
            <Pressable accessibilityRole="button" accessibilityLabel="Salir del registro" onPress={exit} hitSlop={10}>
              <Ionicons name="log-out-outline" size={20} color={colors.ink900} />
            </Pressable>
          }
        />
      }
      footer={<Button title="Registrarme" onPress={onSubmit} loading={loading} disabled={!formState.isValid} testID="register-submit" />}
    >
      <Text className="mb-6 text-center text-sm text-ink-900">
        Completa tus datos <Text className="font-bold">como figuran{'\n'}en tu documento de identidad</Text>
      </Text>

      <View className="gap-4">
        <FormTextField control={control} name="fullName" label="Nombres completos" placeholder="Escribe tus nombres y apellidos" autoComplete="name" />

        <View>
          <Text className="mb-1.5 text-xs text-ink-700">Documento</Text>
          <View className="flex-row gap-2">
            <View className="w-[38%]">
              <Controller
                control={control}
                name="documentType"
                render={({ field: { value, onChange, onBlur }, fieldState }) => (
                  <DocumentTypeSelect
                    value={value}
                    error={fieldState.error?.message}
                    onBlur={onBlur}
                    onChange={(type) => {
                      onChange(type)
                      setValue('documentNumber', '', { shouldValidate: getFieldState('documentNumber').isTouched })
                    }}
                  />
                )}
              />
            </View>
            <FormTextField
              className="flex-1"
              control={control}
              name="documentNumber"
              accessibilityLabel="Número de documento"
              placeholder="N° de documento"
              editable={!!documentType}
              keyboardType={documentType === 'PASAPORTE' ? 'default' : 'number-pad'}
              autoCapitalize="characters"
              formatter={(v) =>
                documentType === 'PASAPORTE'
                  ? v.replace(/[^a-zA-Z0-9]/g, '').toUpperCase().slice(0, 15)
                  : onlyDigits(v, documentRule?.maxLength ?? 9)
              }
              apiError={apiFieldError('DUPLICATE_DNI')}
            />
          </View>
        </View>

        <AlertBanner
          variant="info"
          message="Tu documento de identidad debe coincidir con tus datos para evitar inconvenientes al momento de hacer una primera operación"
        />

        <View className="flex-row gap-2">
          <FormTextField
            className="flex-1"
            control={control}
            name="phone"
            label="Celular"
            placeholder="N° de celular"
            keyboardType="phone-pad"
            formatter={(v) => onlyDigits(v, 9)}
            autoComplete="tel"
            apiError={apiFieldError('INVALID_PHONE')}
          />
          <FormTextField
            className="flex-1"
            control={control}
            name="birthDate"
            label="Fecha de nacimiento"
            placeholder="DD/MM/AAAA"
            keyboardType="number-pad"
            formatter={maskDate}
          />
        </View>

        <FormSelectField
          control={control}
          name="previousExchangePlace"
          label="¿Dónde cambiabas antes? (Opcional)"
          placeholder="Último lugar de cambio"
          options={PLACE_OPTIONS}
        />

        <View className="gap-3">
          <Controller
            control={control}
            name="acceptTerms"
            render={({ field: { value, onChange }, fieldState }) => (
              <Checkbox
                accessibilityLabel="He leído y acepto los Términos y condiciones"
                label={
                  <Text className="text-[11px] text-ink-700">
                    He leído y acepto los <Text className="font-bold text-ink-900 underline">Términos y condiciones</Text>
                  </Text>
                }
                checked={value}
                onChange={onChange}
                error={fieldState.error?.message}
              />
            )}
          />
          <Controller
            control={control}
            name="acceptDataPolicy"
            render={({ field: { value, onChange }, fieldState }) => (
              <Checkbox
                accessibilityLabel="Acepto la Política de Tratamiento de datos personales de Kambista"
                label={
                  <Text className="text-[11px] text-ink-700">
                    Acepto de manera expresa e informada la{' '}
                    <Text className="font-bold text-ink-900 underline">Política de Tratamiento de datos personales de Kambista</Text>
                  </Text>
                }
                checked={value}
                onChange={onChange}
                error={fieldState.error?.message}
              />
            )}
          />
        </View>

        {error ? <AlertBanner title={error.data.title} message={error.data.message} onDismiss={clearError} /> : null}
      </View>
    </Screen>
  )
}


/** Selector de tipo de documento (al cambiarlo se limpia el número). */
function DocumentTypeSelect(props: {
  value: DocumentType | undefined
  error?: string
  onBlur: () => void
  onChange: (value: DocumentType) => void
}) {
  return (
    <SelectField
      sheetTitle="Tipo de documento"
      placeholder="Tipo"
      value={props.value ?? ''}
      options={DOCUMENT_OPTIONS}
      onChange={(value) => props.onChange(value as DocumentType)}
      onBlur={props.onBlur}
      error={props.error}
      testID="document-type"
    />
  )
}
