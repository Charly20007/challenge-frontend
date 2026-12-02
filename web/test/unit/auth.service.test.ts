import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { authService, DEMO_USER, MOCK_DUPLICATE_DNI, MOCK_INVALID_PHONE } from '~/services/auth.service'
import type { RegisterPayload } from '~/types/auth'

const payload: RegisterPayload = {
  fullName: 'Ana  Lucía Pérez',
  documentType: 'DNI',
  documentNumber: '11223344',
  birthDate: '20/05/1995',
  phone: '987111222',
  email: 'ana@correo.com',
  password: 'Clave2026',
}

async function resolve<T>(promise: Promise<T>) {
  await vi.runAllTimersAsync()
  return promise
}

describe('authService (mock)', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())

  it('inicia sesión con el usuario demo', async () => {
    const response = await resolve(authService.login({ email: DEMO_USER.email, password: DEMO_USER.password }))
    expect(response.success).toBe(true)
    if (response.success) expect(response.data).not.toHaveProperty('password')
  })

  it('rechaza credenciales incorrectas', async () => {
    const response = await resolve(authService.login({ email: DEMO_USER.email, password: 'otra' }))
    expect(response).toMatchObject({ success: false, data: { name: 'INVALID_CREDENTIALS' } })
  })

  it(`devuelve DUPLICATE_DNI con el DNI ${MOCK_DUPLICATE_DNI}`, async () => {
    const response = await resolve(authService.register({ ...payload, documentNumber: MOCK_DUPLICATE_DNI }))
    expect(response).toEqual({
      success: false,
      data: {
        name: 'DUPLICATE_DNI',
        title: 'DNI en uso',
        message: 'El número de documento registrado ya está en uso.',
      },
    })
  })

  it(`devuelve INVALID_PHONE con el celular ${MOCK_INVALID_PHONE}`, async () => {
    const response = await resolve(authService.register({ ...payload, phone: MOCK_INVALID_PHONE }))
    expect(response).toMatchObject({ success: false, data: { name: 'INVALID_PHONE' } })
  })

  it('registra un usuario válido', async () => {
    const response = await resolve(authService.register(payload))
    expect(response).toMatchObject({
      success: true,
      data: { email: payload.email, fullName: 'Ana Lucía Pérez', firstName: 'Ana', koinks: 0 },
    })
    await expect(resolve(authService.isEmailTaken(payload.email))).resolves.toBe(false) // node: sin localStorage
  })
})
