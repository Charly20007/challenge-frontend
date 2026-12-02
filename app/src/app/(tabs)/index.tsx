import { router, useFocusEffect } from 'expo-router'
import { useCallback } from 'react'
import { View } from 'react-native'
import { Logo } from '@/components/brand/Logo'
import { ExchangeCalculator } from '@/components/exchange/ExchangeCalculator'
import { AlertBanner, Button, Screen } from '@/components/ui'
import { selectCanOperate, selectQuote, useExchangeStore } from '@/store/exchange.store'
import { useOperationStore } from '@/store/operation.store'

const RATE_REFRESH_MS = 60_000

export default function HomeScreen() {
  const rateError = useExchangeStore((s) => s.rateError)
  const canOperate = useExchangeStore(selectCanOperate)

  // Carga el tipo de cambio al entrar y lo refresca mientras la pantalla está visible
  useFocusEffect(
    useCallback(() => {
      const store = useExchangeStore.getState()
      void (store.rate ? store.fetchRate() : store.init())
      const interval = setInterval(() => void useExchangeStore.getState().fetchRate(), RATE_REFRESH_MS)
      return () => clearInterval(interval)
    }, []),
  )

  function startOperation() {
    useOperationStore.getState().start(selectQuote(useExchangeStore.getState()))
    router.push('/operation/details')
  }

  return (
    <Screen>
      <View className="mb-6 mt-2 items-center">
        <Logo />
      </View>

      {rateError ? (
        <View className="mb-4 gap-3">
          <AlertBanner title={rateError.data.title} message={rateError.data.message} />
          <Button title="Reintentar" variant="outline" onPress={() => void useExchangeStore.getState().init()} />
        </View>
      ) : null}

      <ExchangeCalculator />

      <Button title="Iniciar operación" onPress={startOperation} disabled={!canOperate} testID="start-operation" className="mt-5" />
    </Screen>
  )
}
