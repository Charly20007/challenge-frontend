import type { ReactNode } from 'react'
import { Modal, Pressable, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { Text } from './Text'

interface BottomSheetProps {
  visible: boolean
  title?: string
  onClose: () => void
  children: ReactNode
}

/** Hoja inferior usada por selectores y por "Selecciona tu cuenta destino". */
export function BottomSheet({ visible, title, onClose, children }: BottomSheetProps) {
  const insets = useSafeAreaInsets()
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <Pressable className="flex-1 bg-ink-900/50" onPress={onClose} accessibilityLabel="Cerrar" />
      <View className="max-h-[70%] rounded-t-2xl bg-white" style={{ paddingBottom: insets.bottom + 8 }}>
        {title ? (
          <View className="border-b border-ink-100 px-5 pb-3 pt-5">
            <Text className="text-[13px] font-semibold text-ink-900">{title}</Text>
          </View>
        ) : null}
        {children}
      </View>
    </Modal>
  )
}
