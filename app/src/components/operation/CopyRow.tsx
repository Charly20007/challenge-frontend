import { Ionicons } from '@expo/vector-icons'
import * as Clipboard from 'expo-clipboard'
import * as Haptics from 'expo-haptics'
import { useEffect, useState } from 'react'
import { Pressable, View } from 'react-native'
import { Text } from '@/components/ui'
import { colors } from '@/constants/theme'

interface CopyRowProps {
  label: string
  value: string
  copyable?: boolean
}

/** Dato de la cuenta de Kambista con botón de copiar. */
export function CopyRow({ label, value, copyable = true }: CopyRowProps) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timeout = setTimeout(() => setCopied(false), 1500)
    return () => clearTimeout(timeout)
  }, [copied])

  async function copy() {
    await Clipboard.setStringAsync(value.replace(/[^\d.A-Za-z]/g, ''))
    void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)
    setCopied(true)
  }

  return (
    <View>
      <Text className="text-[10px] font-semibold text-ink-700">{label}</Text>
      <View className="mt-0.5 flex-row items-center gap-2">
        <Text className="text-[13px] font-bold text-ink-900">{value}</Text>
        {copyable ? (
          <Pressable accessibilityRole="button" accessibilityLabel={`Copiar ${label}`} onPress={() => void copy()} hitSlop={8}>
            <Ionicons name={copied ? 'checkmark-done' : 'copy-outline'} size={14} color={copied ? colors.mint600 : colors.ink500} />
          </Pressable>
        ) : null}
      </View>
    </View>
  )
}
