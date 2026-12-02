import type { ReactNode } from 'react'
import { KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native'
import { SafeAreaView, type Edge } from 'react-native-safe-area-context'

interface ScreenProps {
  children: ReactNode
  /** Contenido fijo en la parte inferior (botones de acción). */
  footer?: ReactNode
  scroll?: boolean
  dark?: boolean
  edges?: Edge[]
}

export function Screen({ children, footer, scroll = true, dark = false, edges = ['top'] }: ScreenProps) {
  const background = dark ? 'bg-ink-900' : 'bg-ink-50'
  return (
    <SafeAreaView edges={edges} className={`flex-1 ${background}`}>
      <KeyboardAvoidingView className="flex-1" behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        {scroll ? (
          <ScrollView
            className="flex-1"
            contentContainerClassName="grow px-5 pb-8 pt-4"
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            {children}
          </ScrollView>
        ) : (
          <View className="flex-1 px-5 pt-4">{children}</View>
        )}
        {footer ? <View className="border-t border-ink-100 bg-white px-5 pb-6 pt-4">{footer}</View> : null}
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}
