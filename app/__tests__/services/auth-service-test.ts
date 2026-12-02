import { authService, DEMO_USER, MOCK_DUPLICATE_DNI, MOCK_INVALID_PHONE } from '@/services/auth.service'
import type { RegisterPayload } from '@/types/auth'

const payload: RegisterPayload = {
  email: 'ana.test@correo.com',
  password: 'Clave2026',
  fullName: 'Ana  Lucía Pérez',
  documentType: 'DNI',
  documentNumber: '55667788',
  phone: '987111222',
  birthDate: '20/05/1995',
}

async function run<T>(promise: Promise<T>) {
  await jest.runAllTimersAsync()
  return promise
}

describe('authService (mock)', () => {
  beforeEach(() => jest.useFakeTimers())
  afterEach(() => jest.useRealTimers())

  it('inicia sesión con el usuario demo', async () => {
    const response = await run(authService.login({ email: DEMO_USER.email, password: DEMO_USER.password }))
    expect(response.success).toBe(true)
    if (response.success) expect(response.data).not.toHaveProperty('password')
  })

  it('rechaza credenciales incorrectas', async () => {
    const response = await run(authService.login({ email: DEMO_USER.email, password: 'mal' }))
    expect(response).toMatchObject({ success: false, data: { name: 'INVALID_CREDENTIALS' } })
  })

  it('devuelve DUPLICATE_DNI con el DNI de prueba', async () => {
    const response = await run(authService.register({ ...payload, documentNumber: MOCK_DUPLICATE_DNI }))
    expect(response).toEqual({
      success: false,
      data: { name: 'DUPLICATE_DNI', title: 'DNI en uso', message: 'El número de documento registrado ya está en uso.' },
    })
  })

  it('devuelve INVALID_PHONE con el celular de prueba', async () => {
    const response = await run(authService.register({ ...payload, phone: MOCK_INVALID_PHONE }))
    expect(response).toMatchObject({ success: false, data: { name: 'INVALID_PHONE' } })
  })

  it('registra, normaliza el nombre y luego permite iniciar sesión', async () => {
    const registered = await run(authService.register(payload))
    expect(registered).toMatchObject({ success: true, data: { fullName: 'Ana Lucía Pérez', firstName: 'Ana' } })
    expect(await run(authService.isEmailTaken(payload.email))).toBe(true)
    const login = await run(authService.login({ email: payload.email, password: payload.password }))
    expect(login.success).toBe(true)
  })
})
