import { fireEvent, render, screen } from '@testing-library/react-native'
import { Button } from '@/components/ui/Button'

describe('Button', () => {
  it('ejecuta onPress', async () => {
    const onPress = jest.fn()
    await render(<Button title="Continuar" onPress={onPress} />)
    await fireEvent.press(screen.getByRole('button', { name: 'Continuar' }))
    expect(onPress).toHaveBeenCalledTimes(1)
  })

  it('no se puede presionar mientras carga o está deshabilitado', async () => {
    const onPress = jest.fn()
    const { rerender } = await render(<Button title="Enviar" onPress={onPress} loading />)
    await fireEvent.press(screen.getByRole('button', { name: 'Enviar' }))
    await rerender(<Button title="Enviar" onPress={onPress} disabled />)
    await fireEvent.press(screen.getByRole('button', { name: 'Enviar' }))
    expect(onPress).not.toHaveBeenCalled()
  })
})
