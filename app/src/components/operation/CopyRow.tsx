import * as Clipboard from 'expo-clipboard'
import * as Haptics from 'expo-haptics'
import { useEffect, useState } from 'react'
import { Pressable, Text, View } from 'react-native'

export function CopyRow({ label, value }: { label: string; value: string }) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timeout = setTimeout(() => setCopied(false), 1500)
    return () => clearTimeout(timeout)
  }, [copied])

  async function copy() {
    await Clipboard.setStringAsync(value.replace(/-/g, ''))
    void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)
    setCopied(true)
  }

  return (
    <View className="flex-row items-center justify-between gap-4 rounded-2xl bg-white px-4 py-3">
      <View className="flex-1">
        <Text className="text-xs text-ink-500">{label}</Text>
        <Text className="mt-0.5 text-base font-bold text-ink-900">{value}</Text>
      </View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Copiar ${label}`}
        onPress={() => void copy()}
        className={`rounded-xl px-3 py-2 ${copied ? 'bg-mint-500' : 'bg-ink-50'}`}
      >
        <Text className="text-xs font-bold text-ink-900">{copied ? '¡Copiado!' : 'Copiar'}</Text>
      </Pressable>
    </View>
  )
}
