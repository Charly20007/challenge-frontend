import { Ionicons } from '@expo/vector-icons'
import { yupResolver } from '@hookform/resolvers/yup'
import * as DocumentPicker from 'expo-document-picker'
import { Redirect, router } from 'expo-router'
import { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { Image, Pressable, Text, View } from 'react-native'
import { FormTextField } from '@/components/form/FormTextField'
import { OperationStepper } from '@/components/operation/OperationStepper'
import { AlertBanner, Button, FieldError, Header, Screen } from '@/components/ui'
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

  const { control, handleSubmit } = useForm<VoucherForm>({
    resolver: yupResolver(voucherSchema),
    mode: 'onTouched',
    reValidateMode: 'onChange',
    defaultValues: { operationNumber: '', voucher: undefined },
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
      setPickError('Formato no permitido. Sube una imagen (PNG, JPG, WEBP) o un PDF.')
      return
    }
    if ((asset.size ?? 0) > MAX_VOUCHER_SIZE) {
      setPickError(`El archivo supera el máximo de ${formatFileSize(MAX_VOUCHER_SIZE)}.`)
      return
    }
    const file: VoucherFile = { uri: asset.uri, name: asset.name, mimeType, size: asset.size ?? 0 }
    onPicked(file)
  }

  const onSubmit = handleSubmit(async ({ operationNumber, voucher }) => {
    const ok = await submit({ operationNumber, file: voucher })
    if (ok) router.replace('/operation/success')
  })

  return (
    <Screen edges={['top', 'bottom']} footer={<Button title="Enviar operación" onPress={onSubmit} loading={submitting} testID="voucher-submit" />}>
      <Header title="Adjunta tu voucher" subtitle="Validaremos tu transferencia y enviaremos el dinero a tu cuenta." />
      <OperationStepper current={2} />

      <View className="gap-5">
        <FormTextField
          control={control}
          name="operationNumber"
          label="Número de operación"
          placeholder="Figura en tu constancia"
          keyboardType="number-pad"
          maxLength={15}
        />

        <Controller
          control={control}
          name="voucher"
          render={({ field: { value, onChange }, fieldState }) => (
            <View>
              <Text className="mb-1.5 text-xs font-semibold text-ink-700">Voucher de la transferencia</Text>
              {value ? (
                <View className="flex-row items-center gap-4 rounded-2xl border-2 border-mint-500 bg-white p-3">
                  {value.mimeType.startsWith('image/') ? (
                    <Image source={{ uri: value.uri }} accessibilityLabel="Vista previa del voucher" className="h-16 w-16 rounded-xl" />
                  ) : (
                    <View className="h-16 w-16 items-center justify-center rounded-xl bg-ink-50">
                      <Ionicons name="document-text" size={28} color={colors.ink500} />
                    </View>
                  )}
                  <View className="flex-1">
                    <Text numberOfLines={1} className="text-sm font-bold text-ink-900">
                      {value.name}
                    </Text>
                    <Text className="text-xs text-ink-500">{formatFileSize(value.size)}</Text>
                  </View>
                  <Pressable accessibilityRole="button" onPress={() => void pickVoucher(onChange)} hitSlop={8}>
                    <Text className="text-xs font-bold text-ink-700 underline">Cambiar</Text>
                  </Pressable>
                </View>
              ) : (
                <Pressable
                  testID="pick-voucher"
                  accessibilityRole="button"
                  accessibilityLabel="Seleccionar voucher"
                  onPress={() => void pickVoucher(onChange)}
                  className={`items-center rounded-2xl border-2 border-dashed bg-white px-6 py-8 ${fieldState.error || pickError ? 'border-danger-600' : 'border-ink-300'}`}
                >
                  <Ionicons name="cloud-upload-outline" size={36} color={colors.mint600} />
                  <Text className="mt-3 text-sm font-bold text-ink-900">Toca para adjuntar tu voucher</Text>
                  <Text className="mt-1 text-xs text-ink-500">PNG, JPG, WEBP o PDF · Máx. {formatFileSize(MAX_VOUCHER_SIZE)}</Text>
                </Pressable>
              )}
              <FieldError message={pickError ?? fieldState.error?.message} />
            </View>
          )}
        />

        {error ? <AlertBanner title={error.data.title} message={error.data.message} /> : null}
      </View>
    </Screen>
  )
}
