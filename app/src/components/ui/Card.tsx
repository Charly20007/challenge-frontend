import type { ReactNode } from 'react'
import { View } from 'react-native'

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <View className={`rounded-3xl bg-white p-5 shadow-sm shadow-ink-900/10 ${className}`}>{children}</View>
}
