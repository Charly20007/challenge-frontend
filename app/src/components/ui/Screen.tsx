import type { ReactNode } from 'react'
import { KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native'
import { SafeAreaView, type Edge } from 'react-native-safe-area-context'

interface ScreenProps {
  children: ReactNode
  /** Barra superior fija (Header). */
  header?: ReactNode
  /** Contenido fijo en la parte inferior (botón principal). */
  footer?: ReactNode
  scroll?: boolean
  /** 'white' para autenticación, 'gray' para las pantallas internas (como en el Figma). */
  background?: 'white' | 'gray'
  edges?: Edge[]
}

export function Screen({ children, header, footer, scroll = true, background = 'gray', edges = ['top'] }: ScreenProps) {
  const bg = background === 'white' ? 'bg-white' : 'bg-ink-50'
  return (
    <SafeAreaView edges={edges} className={`flex-1 ${bg}`}>
      {header ? <View className="bg-white px-4">{header}</View> : null}
      <KeyboardAvoidingView className="flex-1" behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        {scroll ? (
          <ScrollView
            className="flex-1"
            contentContainerClassName="grow px-5 pb-6 pt-4"
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            {children}
          </ScrollView>
        ) : (
          <View className="flex-1 px-5 pt-4">{children}</View>
        )}
        {footer ? <View className={`px-5 pb-5 pt-3 ${bg}`}>{footer}</View> : null}
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}
