import { Ionicons } from '@expo/vector-icons'
import { router, type Href } from 'expo-router'
import type { ReactNode } from 'react'
import { Pressable, View } from 'react-native'
import { colors } from '@/constants/theme'
import { Text } from './Text'

interface HeaderProps {
  title: string
  back?: boolean
  /** Destino si no hay historial (p. ej. al abrir la pantalla por deep link). */
  fallbackHref?: Href
  onBack?: () => void
  right?: ReactNode
}

/** Barra superior del Figma: flecha a la izquierda y título centrado. */
export function Header({ title, back = true, fallbackHref = '/', onBack, right }: HeaderProps) {
  function goBack() {
    if (onBack) return onBack()
    if (router.canGoBack()) router.back()
    else router.replace(fallbackHref)
  }

  return (
    <View className="h-12 flex-row items-center">
      <View className="w-10">
        {back ? (
          <Pressable accessibilityRole="button" accessibilityLabel="Volver" onPress={goBack} hitSlop={10}>
            <Ionicons name="chevron-back" size={22} color={colors.ink900} />
          </Pressable>
        ) : null}
      </View>
      <Text accessibilityRole="header" className="flex-1 text-center text-[13px] font-bold text-ink-900">
        {title}
      </Text>
      <View className="w-10 items-end">{right}</View>
    </View>
  )
}
