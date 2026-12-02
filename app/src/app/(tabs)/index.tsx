import { router, useFocusEffect } from 'expo-router'
import { useCallback } from 'react'
import { Text, View } from 'react-native'
import { ExchangeCalculator } from '@/components/exchange/ExchangeCalculator'
import { RateBadges } from '@/components/exchange/RateBadges'
import { Logo } from '@/components/brand/Logo'
import { AlertBanner, Button, Screen } from '@/components/ui'
import { useAuthStore } from '@/store/auth.store'
import { selectQuote, useExchangeStore } from '@/store/exchange.store'
import { useOperationStore } from '@/store/operation.store'

const RATE_REFRESH_MS = 60_000

export default function HomeScreen() {
  const user = useAuthStore((s) => s.user)
  const rate = useExchangeStore((s) => s.rate)
  const rateLoading = useExchangeStore((s) => s.rateLoading)
  const rateError = useExchangeStore((s) => s.rateError)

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
    <Screen dark>
      <View className="mb-6 flex-row items-center justify-between">
        <Logo dark />
        <Text className="text-sm text-ink-300">Hola, {user?.firstName}</Text>
      </View>

      <Text className="text-3xl font-extrabold leading-tight text-white">
        Cambia al <Text className="text-mint-500">mejor precio</Text>
      </Text>
      <Text className="mb-6 mt-2 text-sm text-ink-300">Tipo de cambio actualizado en tiempo real.</Text>

      {rateError ? (
        <View className="mb-4 gap-3">
          <AlertBanner title={rateError.data.title} message={rateError.data.message} />
          <Button title="Reintentar" variant="secondary" onPress={() => void useExchangeStore.getState().init()} />
        </View>
      ) : (
        <RateBadges bid={rate?.bid} ask={rate?.ask} loading={rateLoading && !rate} />
      )}

      <View className="mt-5">
        <ExchangeCalculator onStart={startOperation} />
      </View>
    </Screen>
  )
}
