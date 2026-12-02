import { yupResolver } from '@hookform/resolvers/yup'
import { router, useLocalSearchParams } from 'expo-router'
import { Controller, useForm, useWatch } from 'react-hook-form'
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { FormSelectField } from '@/components/form/FormSelectField'
import { FormTextField } from '@/components/form/FormTextField'
import { AlertBanner, Button, Checkbox, SegmentedControl, Text } from '@/components/ui'
import { bankAccountSchema, type BankAccountForm } from '@/schemas/account.schema'
import { ACCOUNT_TYPES, catalogService } from '@/services/catalog.service'
import { useAccountsStore } from '@/store/accounts.store'
import type { Currency } from '@/types/exchange'

const CURRENCIES: { value: Currency; label: string }[] = [
  { value: 'PEN', label: 'Soles' },
  { value: 'USD', label: 'Dólares' },
]

const BANK_OPTIONS = catalogService.getBanks().map((b) => ({ value: b.id, label: b.alias === b.name ? b.name : b.alias }))
const TYPE_OPTIONS = ACCOUNT_TYPES.map((t) => ({ value: t.value, label: t.label }))

/** "Agregar cuenta" como hoja inferior sobre la pantalla anterior (Figma). */
export default function NewAccountScreen() {
  const insets = useSafeAreaInsets()
  const params = useLocalSearchParams<{ currency?: Currency }>()
  const initialCurrency = params.currency === 'USD' ? 'USD' : 'PEN'
  const add = useAccountsStore((s) => s.add)

  const { control, handleSubmit, formState } = useForm<BankAccountForm>({
    resolver: yupResolver(bankAccountSchema),
    mode: 'onTouched',
    reValidateMode: 'onChange',
    defaultValues: { accountType: 'SAVINGS', bankId: '', currency: initialCurrency, accountNumber: '', alias: '', isOwner: false },
  })
  const currency = useWatch({ control, name: 'currency' })

  const onSubmit = handleSubmit(({ isOwner: _owner, ...values }) => {
    add({ ...values, alias: values.alias ?? '' })
    router.back()
  })

  return (
    <View className="flex-1 justify-end">
      <Pressable className="absolute inset-0 bg-ink-900/50" accessibilityLabel="Cerrar" onPress={() => router.back()} />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} className="max-h-[92%]">
        <View className="rounded-t-2xl bg-white" style={{ paddingBottom: insets.bottom + 12 }}>
          <View className="items-center pt-2">
            <View className="h-1 w-10 rounded-full bg-ink-200" />
          </View>
          <ScrollView contentContainerClassName="px-5 pt-4 pb-2" keyboardShouldPersistTaps="handled">
            <Text accessibilityRole="header" className="border-b border-ink-100 pb-3 text-sm font-bold text-ink-900">
              Agregar cuenta {currency === 'USD' ? 'dólares' : 'soles'}
            </Text>
            <Text className="mt-4 text-xs text-ink-900">
              La cuenta que registres <Text className="font-bold">debe estar a tu nombre</Text> (titular de este perfil en Kambista)
            </Text>

            <View className="mt-4 gap-4">
              <FormSelectField control={control} name="accountType" label="Tipo de cuenta bancaria" options={TYPE_OPTIONS} />
              <FormSelectField control={control} name="bankId" label="Entidad financiera" placeholder="Selecciona" options={BANK_OPTIONS} />
              <AlertBanner
                variant="info"
                message="Operamos en Lima con todos los bancos. Y en provincia con el BCP y cuentas digitales Interbank."
              />
              <Controller
                control={control}
                name="currency"
                render={({ field: { value, onChange } }) => (
                  <SegmentedControl label="Moneda" value={value} options={CURRENCIES} onChange={onChange} />
                )}
              />
              <FormTextField
                control={control}
                name="accountNumber"
                label="Número de cuenta"
                placeholder="Escribe tu cuenta de destino"
                keyboardType="number-pad"
                maxLength={20}
              />
              <FormTextField control={control} name="alias" label="Ponle nombre a tu cuenta" placeholder="Escribe un alias" maxLength={30} />
              <Controller
                control={control}
                name="isOwner"
                render={({ field: { value, onChange }, fieldState }) => (
                  <Checkbox label="Declaro que esta cuenta es mía" checked={value} onChange={onChange} error={fieldState.error?.message} />
                )}
              />
            </View>
          </ScrollView>
          <View className="px-5 pt-3">
            <Button title="Guardar cuenta" onPress={onSubmit} disabled={!formState.isValid} testID="save-account" />
          </View>
        </View>
      </KeyboardAvoidingView>
    </View>
  )
}
