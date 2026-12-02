import { Ionicons } from '@expo/vector-icons'
import { View } from 'react-native'
import { colors } from '@/constants/theme'

type Kind = 'phone' | 'wallet' | 'document' | 'celebrate'

const ICONS: Record<Kind, { name: keyof typeof Ionicons.glyphMap; accent: keyof typeof Ionicons.glyphMap }> = {
  phone: { name: 'phone-portrait', accent: 'checkmark-circle' },
  wallet: { name: 'wallet', accent: 'swap-horizontal' },
  document: { name: 'document-text', accent: 'cloud-upload' },
  celebrate: { name: 'sparkles', accent: 'checkmark-circle' },
}

/**
 * Ilustración simple hecha con íconos, en lugar de las imágenes 3D del Figma
 * (no se incluyen sus recursos gráficos en el repositorio).
 */
export function Illustration({ kind, size = 96 }: { kind: Kind; size?: number }) {
  const icon = ICONS[kind]
  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={{ width: size, height: size }}
      className="items-center justify-center rounded-full bg-mint-100"
    >
      <Ionicons name={icon.name} size={size * 0.48} color={colors.ink900} />
      <View className="absolute bottom-1 right-1 rounded-full bg-white p-0.5">
        <Ionicons name={icon.accent} size={size * 0.26} color={colors.mint600} />
      </View>
    </View>
  )
}
