import { yupResolver } from '@hookform/resolvers/yup'
import { router, useLocalSearchParams } from 'expo-router'
import { useForm, Controller } from 'react-hook-form'
import { View } from 'react-native'
import { FormSelectField } from '@/components/form/FormSelectField'
import { FormTextField } from '@/components/form/FormTextField'
import { Button, Header, Screen, SegmentedControl } from '@/components/ui'
import { bankAccountSchema, type BankAccountForm } from '@/schemas/account.schema'
import { ACCOUNT_TYPES, catalogService } from '@/services/catalog.service'
import { useAccountsStore } from '@/store/accounts.store'
import type { Currency } from '@/types/exchange'

const CURRENCIES: { value: Currency; label: string }[] = [
  { value: 'PEN', label: 'Soles' },
  { value: 'USD', label: 'Dólares' },
]

const BANK_OPTIONS = catalogService.getBanks().map((b) => ({ value: b.id, label: b.name, description: b.alias }))

export default function NewAccountScreen() {
  // Desde la operación se puede abrir con la moneda ya definida
  const params = useLocalSearchParams<{ currency?: Currency }>()
  const fixedCurrency = params.currency === 'PEN' || params.currency === 'USD' ? params.currency : undefined
  const add = useAccountsStore((s) => s.add)

  const { control, handleSubmit, formState } = useForm<BankAccountForm>({
    resolver: yupResolver(bankAccountSchema),
    mode: 'onTouched',
    reValidateMode: 'onChange',
    defaultValues: { bankId: '', accountType: 'SAVINGS', currency: fixedCurrency ?? 'PEN', accountNumber: '', alias: '' },
  })

  const onSubmit = handleSubmit((values) => {
    add({ ...values, alias: values.alias ?? '' })
    router.back()
  })

  return (
    <Screen edges={['top', 'bottom']} footer={<Button title="Guardar cuenta" onPress={onSubmit} loading={formState.isSubmitting} testID="save-account" />}>
      <Header title="Agregar cuenta" subtitle="Registra la cuenta donde recibirás tu dinero." fallbackHref="/accounts" />
      <View className="gap-5">
        <FormSelectField control={control} name="bankId" label="Banco" placeholder="Selecciona tu banco" options={BANK_OPTIONS} />
        <Controller
          control={control}
          name="accountType"
          render={({ field: { value, onChange }, fieldState }) => (
            <SegmentedControl label="Tipo de cuenta" value={value} options={ACCOUNT_TYPES} onChange={onChange} error={fieldState.error?.message} />
          )}
        />
        {fixedCurrency ? null : (
          <Controller
            control={control}
            name="currency"
            render={({ field: { value, onChange }, fieldState }) => (
              <SegmentedControl label="Moneda" value={value} options={CURRENCIES} onChange={onChange} error={fieldState.error?.message} />
            )}
          />
        )}
        <FormTextField
          control={control}
          name="accountNumber"
          label="Número de cuenta"
          placeholder="Solo dígitos"
          keyboardType="number-pad"
          hint="Ingresa el número sin guiones ni espacios"
        />
        <FormTextField control={control} name="alias" label="Alias (opcional)" placeholder="Ej. Mi cuenta sueldo" maxLength={30} />
      </View>
    </Screen>
  )
}
