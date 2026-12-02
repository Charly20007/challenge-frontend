import type { ReactNode } from 'react'
import { View } from 'react-native'

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <View className={`rounded-lg bg-white p-4 ${className}`}>{children}</View>
}
