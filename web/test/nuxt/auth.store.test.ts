import { createPinia, setActivePinia } from 'pinia'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { DEMO_USER } from '~/services/auth.service'
import { useAuthStore } from '~/stores/auth'

const PERSONAL = { fullName: 'Ana Lucía Pérez', documentType: 'DNI', documentNumber: '11223344', phone: '987111222', birthDate: '20/05/1995' } as const

// Sin latencia simulada: no se usan timers falsos porque afectan a la cookie de sesión
vi.mock('~/services/mock', () => ({ delay: () => Promise.resolve(), randomId: (prefix = '') => `${prefix}TEST` }))

const settle = <T>(promise: Promise<T>) => promise

describe('useAuthStore (registro en dos pasos)', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    localStorage.clear()
  })
  afterEach(() => {
    useAuthStore().logout()
  })

  it('rechaza un correo ya registrado en "Crea tu cuenta"', async () => {
    const auth = useAuthStore()
    expect(await settle(auth.startRegistration({ email: DEMO_USER.email, password: 'Clave2026' }))).toBe(false)
    expect(auth.error?.data.name).toBe('DUPLICATE_EMAIL')
    expect(auth.pendingCredentials).toBeNull()
  })

  it('no completa el registro sin el paso de credenciales', async () => {
    const auth = useAuthStore()
    expect(await settle(auth.completeRegistration({ ...PERSONAL }))).toBe(false)
  })

  it('muestra DUPLICATE_DNI y luego registra con datos válidos', async () => {
    const auth = useAuthStore()
    expect(await settle(auth.startRegistration({ email: 'ana@correo.com', password: 'Clave2026' }))).toBe(true)

    expect(await settle(auth.completeRegistration({ ...PERSONAL, documentNumber: '12345678' }))).toBe(false)
    expect(auth.error?.data.name).toBe('DUPLICATE_DNI')
    expect(auth.pendingCredentials).not.toBeNull()

    expect(await settle(auth.completeRegistration({ ...PERSONAL }))).toBe(true)
    expect(auth.user).toMatchObject({ email: 'ana@correo.com', firstName: 'Ana' })
    expect(auth.pendingCredentials).toBeNull()
  })
})
