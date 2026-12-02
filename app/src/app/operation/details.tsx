import { Ionicons } from '@expo/vector-icons'
import { yupResolver } from '@hookform/resolvers/yup'
import { Redirect, router } from 'expo-router'
import { useEffect } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { Pressable, Text, View } from 'react-native'
import { useShallow } from 'zustand/react/shallow'
import { AccountCard } from '@/components/accounts/AccountCard'
import { FormSelectField } from '@/components/form/FormSelectField'
import { OperationStepper } from '@/components/operation/OperationStepper'
import { QuoteSummary } from '@/components/operation/QuoteSummary'
import { Button, FieldError, Header, Screen } from '@/components/ui'
import { colors } from '@/constants/theme'
import { operationDetailsSchema, type OperationDetailsForm } from '@/schemas/operation.schema'
import { catalogService } from '@/services/catalog.service'
import { selectAccountsByCurrency, useAccountsStore } from '@/store/accounts.store'
import { useOperationStore } from '@/store/operation.store'
import { CURRENCY_LABEL } from '@/utils/format'

const BANK_OPTIONS = catalogService.getBanks().map((b) => ({ value: b.id, label: b.name, description: b.alias }))
const FUND_OPTIONS = catalogService.getSourceFunds().map((s) => ({ value: s.id, label: s.name }))

export default function OperationDetailsScreen() {
  const quote = useOperationStore((s) => s.quote)
  const details = useOperationStore((s) => s.details)
  const setDetails = useOperationStore((s) => s.setDetails)
  const accounts = useAccountsStore(useShallow(selectAccountsByCurrency(quote?.destinationCurrency ?? 'PEN')))

  const { control, handleSubmit, setValue, getValues } = useForm<OperationDetailsForm>({
    resolver: yupResolver(operationDetailsSchema),
    mode: 'onTouched',
    reValidateMode: 'onChange',
    defaultValues: details ?? { originBankId: '', sourceFundId: '', destinationAccountId: '' },
  })

  // Si se acaba de crear una cuenta y no hay ninguna elegida, se selecciona automáticamente
  const lastAccountId = accounts.at(-1)?.id
  useEffect(() => {
    if (lastAccountId && !getValues('destinationAccountId')) {
      setValue('destinationAccountId', lastAccountId, { shouldValidate: true })
    }
  }, [lastAccountId, getValues, setValue])

  if (!quote) return <Redirect href="/" />

  const destinationLabel = CURRENCY_LABEL[quote.destinationCurrency].toLowerCase()

  const onSubmit = handleSubmit((values) => {
    setDetails(values)
    router.push('/operation/transfer')
  })

  return (
    <Screen edges={['top', 'bottom']} footer={<Button title="Continuar" onPress={onSubmit} testID="details-continue" />}>
      <Header title="Crea tu operación" fallbackHref="/" />
      <OperationStepper current={0} />
      <QuoteSummary quote={quote} />

      <View className="gap-5">
        <Text className="text-base font-extrabold text-ink-900">
          ¿Desde qué banco nos envías tus {CURRENCY_LABEL[quote.originCurrency].toLowerCase()}?
        </Text>
        <FormSelectField control={control} name="originBankId" label="Banco de origen" placeholder="Selecciona tu banco" options={BANK_OPTIONS} />
        <FormSelectField control={control} name="sourceFundId" label="Origen de los fondos" placeholder="Selecciona el origen" options={FUND_OPTIONS} />

        <Text className="mt-2 text-base font-extrabold text-ink-900">¿En qué cuenta recibes tus {destinationLabel}?</Text>
        <Controller
          control={control}
          name="destinationAccountId"
          render={({ field: { value, onChange }, fieldState }) => (
            <View accessibilityRole="radiogroup" className="gap-3">
              {accounts.map((account) => (
                <AccountCard key={account.id} account={account} selected={value === account.id} onPress={() => onChange(account.id)} />
              ))}
              {accounts.length === 0 ? (
                <Text className="text-sm text-ink-500">No tienes cuentas en {destinationLabel}. Agrega una para continuar.</Text>
              ) : null}
              <FieldError message={fieldState.error?.message} />
            </View>
          )}
        />
        <Pressable
          accessibilityRole="button"
          onPress={() => router.push({ pathname: '/accounts/new', params: { currency: quote.destinationCurrency } })}
          className="flex-row items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-ink-300 py-4"
        >
          <Ionicons name="add-circle-outline" size={20} color={colors.ink700} />
          <Text className="text-sm font-bold text-ink-700">Agregar cuenta en {destinationLabel}</Text>
        </Pressable>
      </View>
    </Screen>
  )
}
