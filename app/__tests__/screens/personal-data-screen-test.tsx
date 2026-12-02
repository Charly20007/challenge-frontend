import { fireEvent, screen, waitFor } from '@testing-library/react-native'
import { renderRouter } from 'expo-router/testing-library'
import PersonalDataScreen from '@/app/(auth)/personal-data'
import { useAuthStore } from '@/store/auth.store'

jest.mock('@/services/mock', () => ({
  delay: () => Promise.resolve(),
  randomId: (prefix = '') => `${prefix}TEST`,
}))

async function fillForm(documentNumber: string) {
  await fireEvent.changeText(screen.getByLabelText('Nombres completos'), 'Ana Lucía Pérez')
  await fireEvent.press(screen.getByTestId('document-type'))
  await fireEvent.press(await screen.findByLabelText('DNI'))
  await fireEvent.changeText(screen.getByLabelText('Número de documento'), documentNumber)
  await fireEvent.changeText(screen.getByLabelText('Celular'), '987111222')
  await fireEvent.changeText(screen.getByLabelText('Fecha de nacimiento'), '20051995')
  await fireEvent.press(screen.getByLabelText('He leído y acepto los Términos y condiciones'))
  await fireEvent.press(screen.getByLabelText('Acepto la Política de Tratamiento de datos personales de Kambista'))
}

describe('PersonalDataScreen (onboarding)', () => {
  beforeEach(() =>
    useAuthStore.setState({
      user: null,
      error: null,
      loading: false,
      pendingCredentials: { email: `ana${Date.now()}@correo.com`, password: 'Clave2026' },
    }),
  )

  it('muestra DUPLICATE_DNI en el campo de documento', async () => {
    await renderRouter({ index: PersonalDataScreen }, { initialUrl: '/' })
    await fillForm('12345678')
    await waitFor(() => expect(screen.getByTestId('register-submit')).toBeEnabled())
    await fireEvent.press(screen.getByTestId('register-submit'))
    expect(await screen.findByText('DNI en uso')).toBeOnTheScreen()
    expect(useAuthStore.getState().user).toBeNull()
  })

  it('registra al usuario con datos válidos', async () => {
    await renderRouter({ index: PersonalDataScreen }, { initialUrl: '/' })
    await fillForm('44556677')
    await waitFor(() => expect(screen.getByTestId('register-submit')).toBeEnabled())
    await fireEvent.press(screen.getByTestId('register-submit'))
    await waitFor(() => expect(useAuthStore.getState().user?.firstName).toBe('Ana'))
  })
})
