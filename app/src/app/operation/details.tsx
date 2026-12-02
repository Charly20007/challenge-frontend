import { Ionicons } from '@expo/vector-icons'
import { yupResolver } from '@hookform/resolvers/yup'
import { Redirect, router } from 'expo-router'
import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { Pressable, View } from 'react-native'
import { useShallow } from 'zustand/react/shallow'
import { accountTitle } from '@/components/accounts/AccountCard'
import { FormSelectField } from '@/components/form/FormSelectField'
import { OperationStepper } from '@/components/operation/OperationStepper'
import { QuoteSummary } from '@/components/operation/QuoteSummary'
import { AlertBanner, Button, Header, Screen, Text } from '@/components/ui'
import { colors } from '@/constants/theme'
import { operationDetailsSchema, type OperationDetailsForm } from '@/schemas/operation.schema'
import { catalogService } from '@/services/catalog.service'
import { selectAccountsByCurrency, useAccountsStore } from '@/store/accounts.store'
import { useOperationStore } from '@/store/operation.store'
import { maskAccountNumber } from '@/utils/format'

const BANK_OPTIONS = catalogService.getBanks().map((b) => ({ value: b.id, label: b.name }))
const FUND_OPTIONS = catalogService.getSourceFunds().map((s) => ({ value: s.id, label: s.name }))

export default function OperationDetailsScreen() {
  const quote = useOperationStore((s) => s.quote)
  const details = useOperationStore((s) => s.details)
  const setDetails = useOperationStore((s) => s.setDetails)
  const accounts = useAccountsStore(useShallow(selectAccountsByCurrency(quote?.destinationCurrency ?? 'PEN')))

  const { control, handleSubmit, setValue, getValues, formState } = useForm<OperationDetailsForm>({
    resolver: yupResolver(operationDetailsSchema),
    mode: 'onTouched',
    reValidateMode: 'onChange',
    defaultValues: details ?? { originBankId: '', destinationAccountId: '', sourceFundId: '' },
  })

  // Si se acaba de crear una cuenta y no hay ninguna elegida, se selecciona automáticamente
  const lastAccountId = accounts.at(-1)?.id
  useEffect(() => {
    if (lastAccountId && !getValues('destinationAccountId')) {
      setValue('destinationAccountId', lastAccountId, { shouldValidate: true })
    }
  }, [lastAccountId, getValues, setValue])

  if (!quote) return <Redirect href="/" />

  const accountOptions = accounts.map((a) => ({ value: a.id, label: accountTitle(a), description: maskAccountNumber(a.accountNumber) }))

  const onSubmit = handleSubmit((values) => {
    setDetails(values)
    router.push('/operation/transfer')
  })

  return (
    <Screen
      edges={['top', 'bottom']}
      header={
        <>
          <Header title="Completa los datos" fallbackHref="/" />
          <OperationStepper current={0} />
        </>
      }
      footer={<Button title="Continuar" onPress={onSubmit} disabled={!formState.isValid} testID="details-continue" />}
    >
      <View className="gap-4">
        <QuoteSummary quote={quote} />
        <AlertBanner
          variant="info"
          message={
            <Text className="text-[11px] text-info-700">
              Tiempo estimado de espera <Text className="font-bold">BCP, Interbank, BanBif, Pichincha:</Text> 15 minutos.{'\n'}
              <Text className="font-bold">Otros bancos:</Text> 1 día hábil
            </Text>
          }
        />
        <FormSelectField
          control={control}
          name="originBankId"
          label="¿Desde qué banco nos envías tu dinero?"
          placeholder="Selecciona"
          options={BANK_OPTIONS}
          testID="origin-bank"
        />
        <FormSelectField
          control={control}
          name="destinationAccountId"
          label="¿En qué cuenta deseas recibir tu dinero?"
          sheetTitle="Selecciona tu cuenta destino"
          placeholder="Selecciona"
          options={accountOptions}
          testID="destination-account"
          footer={(close) => (
            <Pressable
              accessibilityRole="button"
              onPress={() => {
                close()
                router.push({ pathname: '/accounts/new', params: { currency: quote.destinationCurrency } })
              }}
              className="flex-row items-center gap-3 px-5 py-4"
            >
              <View className="h-6 w-6 items-center justify-center rounded border border-ink-900">
                <Ionicons name="add" size={16} color={colors.ink900} />
              </View>
              <Text className="text-xs text-ink-900">Agregar cuenta</Text>
            </Pressable>
          )}
        />
        <AlertBanner
          variant="warning"
          message={
            <Text className="text-[11px] text-warn-700">
              Recuerda que las cuentas deben estar <Text className="font-bold">a tu nombre.</Text> Kambista no transfiere a{' '}
              <Text className="font-bold">cuentas de terceros</Text>
            </Text>
          }
        />
        <FormSelectField
          control={control}
          name="sourceFundId"
          label="Origen de fondos"
          placeholder="Selecciona"
          options={FUND_OPTIONS}
          testID="source-fund"
        />
      </View>
    </Screen>
  )
}
