import { Ionicons } from '@expo/vector-icons'
import { yupResolver } from '@hookform/resolvers/yup'
import * as DocumentPicker from 'expo-document-picker'
import { Redirect, router } from 'expo-router'
import { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { Pressable, View } from 'react-native'
import { Illustration } from '@/components/illustrations/Illustration'
import { OperationStepper } from '@/components/operation/OperationStepper'
import { AlertBanner, Button, FieldError, Header, Screen, Text } from '@/components/ui'
import { colors } from '@/constants/theme'
import { voucherSchema, type VoucherForm } from '@/schemas/operation.schema'
import { MAX_VOUCHER_SIZE, VOUCHER_TYPES } from '@/services/operation.service'
import { useOperationStore } from '@/store/operation.store'
import type { VoucherFile } from '@/types/operation'
import { formatFileSize } from '@/utils/format'

export default function OperationVoucherScreen() {
  const quote = useOperationStore((s) => s.quote)
  const details = useOperationStore((s) => s.details)
  const submitting = useOperationStore((s) => s.submitting)
  const error = useOperationStore((s) => s.error)
  const submit = useOperationStore((s) => s.submit)
  const [pickError, setPickError] = useState<string | null>(null)

  const { control, handleSubmit, formState } = useForm<VoucherForm>({
    resolver: yupResolver(voucherSchema),
    mode: 'onChange',
    defaultValues: { voucher: undefined },
  })

  if (!quote || !details) return <Redirect href="/" />

  async function pickVoucher(onPicked: (file: VoucherFile) => void) {
    setPickError(null)
    const result = await DocumentPicker.getDocumentAsync({ type: VOUCHER_TYPES, copyToCacheDirectory: true, multiple: false })
    if (result.canceled) return
    const asset = result.assets[0]
    if (!asset) return
    const mimeType = asset.mimeType ?? ''
    if (!VOUCHER_TYPES.includes(mimeType)) {
      setPickError('Formato no permitido. Sube una imagen, un Word o un PDF.')
      return
    }
    if ((asset.size ?? 0) > MAX_VOUCHER_SIZE) {
      setPickError('El archivo supera el máximo de 10 MB.')
      return
    }
    onPicked({ uri: asset.uri, name: asset.name, mimeType, size: asset.size ?? 0 })
  }

  const onSubmit = handleSubmit(async ({ voucher }) => {
    const ok = await submit(voucher)
    if (ok) router.replace('/operation/success')
  })

  return (
    <Screen
      edges={['top', 'bottom']}
      header={
        <>
          <Header title="Envía tu constancia" />
          <OperationStepper current={2} />
        </>
      }
      footer={<Button title="Enviar constancia" onPress={onSubmit} loading={submitting} disabled={!formState.isValid} testID="voucher-submit" />}
    >
      <View className="rounded-lg bg-white px-5 py-5">
        <View className="items-center">
          <Illustration kind="document" size={72} />
        </View>
        <Text className="mt-4 text-sm text-ink-900">Adjunta la constancia de tu transferencia para poder verificar tu operación.</Text>

        <Controller
          control={control}
          name="voucher"
          render={({ field: { value, onChange }, fieldState }) => (
            <View className="mt-4 rounded-lg border border-ink-200 p-3">
              <Text className="mb-2 text-xs text-ink-900">Sube el archivo de tu constancia</Text>
              <Pressable
                testID="pick-voucher"
                accessibilityRole="button"
                accessibilityLabel={value ? `Cambiar archivo ${value.name}` : 'Selecciona archivo'}
                onPress={() => void pickVoucher(onChange)}
                className={`h-10 flex-row items-center rounded-lg border px-3 ${fieldState.error || pickError ? 'border-danger-600' : 'border-ink-200'}`}
              >
                <Text numberOfLines={1} className={`flex-1 text-center text-xs ${value ? 'font-semibold text-ink-900' : 'text-ink-400'}`}>
                  {value ? value.name : 'Selecciona archivo'}
                </Text>
                <Ionicons name={value ? 'checkmark-circle' : 'image-outline'} size={18} color={value ? colors.mint600 : colors.ink700} />
              </Pressable>
              <Text className="mt-1.5 text-[10px] text-ink-500">
                {value ? `${formatFileSize(value.size)} · ` : ''}*Tamaño máximo permitido del archivo 10 MB
              </Text>
              <FieldError message={pickError ?? fieldState.error?.message} />
            </View>
          )}
        />

        <View className="mt-4">
          <Text className="text-xs text-ink-900">Recuerda:</Text>
          {[
            ['El voucher enviado debe tener el ', 'monto, datos del beneficiario, fecha y hora.'],
            ['El voucher debe ser legible', ''],
            ['Archivos permitidos ', 'imágenes, word y PDF'],
          ].map(([text, bold]) => (
            <Text key={text} className="ml-2 text-xs text-ink-900">
              • {text}
              {bold ? <Text className="font-bold">{bold}</Text> : null}
            </Text>
          ))}
        </View>
      </View>

      {error ? <AlertBanner className="mt-4" title={error.data.title} message={error.data.message} /> : null}
    </Screen>
  )
}
