import { Text as RNText, type TextProps } from 'react-native'
import { fonts } from '@/constants/theme'

/**
 * Montserrat viene en una familia por peso (Montserrat_700Bold, etc.).
 * Este Text toma la clase de peso (`font-bold`, `font-semibold`...) y la convierte
 * en la familia correcta, para que se vea igual en Android, iOS y web.
 */
const FAMILY_BY_CLASS: Record<string, string> = {
  'font-normal': fonts.regular,
  'font-medium': fonts.medium,
  'font-semibold': fonts.semibold,
  'font-bold': fonts.bold,
  'font-extrabold': fonts.extrabold,
}

const WEIGHT_CLASS = /(^|\s)(font-(?:normal|medium|semibold|bold|extrabold))(?=\s|$)/

export function resolveFont(className = '') {
  const match = WEIGHT_CLASS.exec(className)
  const fontFamily = (match?.[2] && FAMILY_BY_CLASS[match[2]]) || fonts.regular
  return { fontFamily, className: className.replace(WEIGHT_CLASS, ' ').trim() }
}

export function Text({ className, style, ...props }: TextProps & { className?: string }) {
  const font = resolveFont(className)
  return <RNText {...props} className={font.className} style={[{ fontFamily: font.fontFamily }, style]} />
}
