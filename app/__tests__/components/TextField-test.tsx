import { fireEvent, render, screen } from '@testing-library/react-native'
import { TextField } from '@/components/ui/TextField'
import { onlyDigits } from '@/utils/format'

describe('TextField', () => {
  it('muestra el error de validación', async () => {
    await render(<TextField label="Celular" value="" onChangeText={jest.fn()} error="El celular debe tener 9 dígitos" />)
    expect(screen.getByText('El celular debe tener 9 dígitos')).toBeOnTheScreen()
  })

  it('aplica el formatter al escribir', async () => {
    const onChangeText = jest.fn()
    await render(<TextField label="Celular" value="" onChangeText={onChangeText} formatter={(v) => onlyDigits(v, 9)} />)
    await fireEvent.changeText(screen.getByLabelText('Celular'), '98a7-654')
    expect(onChangeText).toHaveBeenCalledWith('987654')
  })

  it('permite mostrar la contraseña con el ícono del ojo', async () => {
    await render(<TextField label="Contraseña" value="secreto" onChangeText={jest.fn()} secureTextEntry />)
    expect(screen.getByLabelText('Contraseña')).toHaveProp('secureTextEntry', true)
    await fireEvent.press(screen.getByLabelText('Mostrar contraseña'))
    expect(screen.getByLabelText('Contraseña')).toHaveProp('secureTextEntry', false)
  })
})
