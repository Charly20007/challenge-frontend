import type { APIResponse } from '@/types/api'
import type { LoginPayload, RegisterPayload, User } from '@/types/auth'
import { apiError } from './errors'
import { delay, randomId } from './mock'

/**
 * Servicio de autenticación simulado (el reto no provee API).
 * Los usuarios registrados viven en memoria durante la sesión de la app.
 */

export const MOCK_DUPLICATE_DNI = '12345678'
export const MOCK_INVALID_PHONE = '999999999'

type StoredUser = User & { password: string }

export const DEMO_USER: StoredUser = {
  id: 'demo',
  fullName: 'Usuario Ejemplo',
  firstName: 'Ejemplo',
  email: 'demo@kambista.com',
  password: 'Kambista123',
  documentType: 'DNI',
  documentNumber: '87654321',
  phone: '987654321',
}

const users: StoredUser[] = [DEMO_USER]

const toPublicUser = ({ password: _password, ...user }: StoredUser): User => user

export const authService = {
  async login({ email, password }: LoginPayload): Promise<APIResponse<User>> {
    await delay()
    const user = users.find((u) => u.email === email.trim().toLowerCase())
    if (!user || user.password !== password) {
      return apiError(
        'INVALID_CREDENTIALS',
        'Credenciales incorrectas',
        'El correo o la contraseña no son correctos. Verifica tus datos e inténtalo de nuevo.',
      )
    }
    return { success: true, data: toPublicUser(user) }
  },

  async register(payload: RegisterPayload): Promise<APIResponse<User>> {
    await delay(900)
    if (payload.documentNumber === MOCK_DUPLICATE_DNI || users.some((u) => u.documentNumber === payload.documentNumber)) {
      return apiError('DUPLICATE_DNI', 'DNI en uso', 'El número de documento registrado ya está en uso.')
    }
    if (payload.phone === MOCK_INVALID_PHONE) {
      return apiError('INVALID_PHONE', 'Celular inválido', 'El número de celular ingresado ya está en uso o no es válido.')
    }
    const email = payload.email.trim().toLowerCase()
    if (users.some((u) => u.email === email)) {
      return apiError('DUPLICATE_EMAIL', 'Correo en uso', 'Ya existe una cuenta registrada con este correo.')
    }
    const fullName = payload.fullName.trim().replace(/\s+/g, ' ')
    const user: StoredUser = {
      id: randomId('U-'),
      fullName,
      firstName: fullName.split(' ')[0] ?? fullName,
      email,
      password: payload.password,
      documentType: payload.documentType,
      documentNumber: payload.documentNumber,
      phone: payload.phone,
    }
    users.push(user)
    return { success: true, data: toPublicUser(user) }
  },

  /** Indica si el correo ya existe (para validar antes de pedir los datos personales). */
  async isEmailTaken(email: string): Promise<boolean> {
    await delay(300)
    return users.some((u) => u.email === email.trim().toLowerCase())
  },
}
