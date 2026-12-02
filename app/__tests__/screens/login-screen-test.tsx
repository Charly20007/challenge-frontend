import { fireEvent, screen, waitFor } from '@testing-library/react-native'
import { renderRouter } from 'expo-router/testing-library'
import LoginScreen from '@/app/(auth)/login'
import { useAuthStore } from '@/store/auth.store'

jest.mock('@/services/mock', () => ({
  delay: () => Promise.resolve(),
  randomId: (prefix = '') => `${prefix}TEST`,
}))

describe('LoginScreen', () => {
  beforeEach(() => useAuthStore.setState({ user: null, error: null, loading: false }))

  it('valida el correo en tiempo real y deshabilita el botón', async () => {
    await renderRouter({ index: LoginScreen }, { initialUrl: '/' })
    const email = screen.getByLabelText('Correo electrónico')
    await fireEvent.changeText(email, 'correo-malo')
    await fireEvent(email, 'blur')
    expect(await screen.findByText('Ingresa un correo electrónico válido')).toBeOnTheScreen()
    expect(screen.getByTestId('login-submit')).toBeDisabled()
  })

  it('muestra el error de credenciales de la API', async () => {
    await renderRouter({ index: LoginScreen }, { initialUrl: '/' })
    await fireEvent.changeText(screen.getByLabelText('Correo electrónico'), 'demo@kambista.com')
    await fireEvent.changeText(screen.getByLabelText('Contraseña'), 'incorrecta')
    await waitFor(() => expect(screen.getByTestId('login-submit')).toBeEnabled())
    await fireEvent.press(screen.getByTestId('login-submit'))
    expect(await screen.findByText('Credenciales incorrectas')).toBeOnTheScreen()
  })

  it('inicia sesión con la cuenta de prueba', async () => {
    await renderRouter({ index: LoginScreen }, { initialUrl: '/' })
    await fireEvent.press(screen.getByText('Toca para completar'))
    await waitFor(() => expect(screen.getByTestId('login-submit')).toBeEnabled())
    await fireEvent.press(screen.getByTestId('login-submit'))
    await waitFor(() => expect(useAuthStore.getState().user?.email).toBe('demo@kambista.com'))
  })
})
