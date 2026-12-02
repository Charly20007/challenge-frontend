import { resolveFont } from '@/components/ui/Text'

describe('Text (Montserrat por peso)', () => {
  it('convierte la clase de peso en la familia correcta y la quita del className', () => {
    expect(resolveFont('text-sm font-bold text-ink-900')).toEqual({ fontFamily: 'Montserrat_700Bold', className: 'text-sm  text-ink-900' })
    expect(resolveFont('font-semibold')).toEqual({ fontFamily: 'Montserrat_600SemiBold', className: '' })
    expect(resolveFont('text-xs')).toEqual({ fontFamily: 'Montserrat_400Regular', className: 'text-xs' })
  })
})
