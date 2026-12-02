import type { APIResponse } from '~/types/api'
import type { LoginPayload, RegisterPayload, User } from '~/types/auth'
import { apiError } from './errors'
import { delay, randomId } from './mock'

/**
 * Servicio de autenticación simulado (el reto no provee API).
 * Los usuarios registrados se guardan en localStorage para poder iniciar sesión luego.
 */

const STORAGE_KEY = 'kb:users'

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
  koinks: 2500,
}

function readUsers(): StoredUser[] {
  if (!import.meta.client) return [DEMO_USER]
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]') as StoredUser[]
    return [DEMO_USER, ...stored]
  } catch {
    return [DEMO_USER]
  }
}

function saveUser(user: StoredUser) {
  if (!import.meta.client) return
  const users = readUsers().filter((u) => u.id !== DEMO_USER.id)
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...users, user]))
}

function toPublicUser({ password: _password, ...user }: StoredUser): User {
  return user
}

export const authService = {
  async login({ email, password }: LoginPayload): Promise<APIResponse<User>> {
    await delay()
    const user = readUsers().find((u) => u.email.toLowerCase() === email.trim().toLowerCase())
    if (!user || user.password !== password) {
      return apiError(
        'INVALID_CREDENTIALS',
        'Credenciales incorrectas',
        'El correo o la contraseña no son correctos. Verifica tus datos e inténtalo de nuevo.',
      )
    }
    return { success: true, data: toPublicUser(user) }
  },

  async isEmailTaken(email: string): Promise<boolean> {
    await delay(300)
    return readUsers().some((u) => u.email.toLowerCase() === email.trim().toLowerCase())
  },

  async register(payload: RegisterPayload): Promise<APIResponse<User>> {
    await delay(900)
    const users = readUsers()

    if (payload.documentNumber === MOCK_DUPLICATE_DNI || users.some((u) => u.documentNumber === payload.documentNumber)) {
      return apiError('DUPLICATE_DNI', 'DNI en uso', 'El número de documento registrado ya está en uso.')
    }
    if (payload.phone === MOCK_INVALID_PHONE) {
      return apiError('INVALID_PHONE', 'Celular inválido', 'El número de celular ingresado ya está en uso o no es válido.')
    }
    if (users.some((u) => u.email.toLowerCase() === payload.email.trim().toLowerCase())) {
      return apiError('DUPLICATE_EMAIL', 'Correo en uso', 'Ya existe una cuenta registrada con este correo.')
    }

    const fullName = payload.fullName.trim().replace(/\s+/g, ' ')
    const user: StoredUser = {
      id: randomId('U-'),
      fullName,
      firstName: fullName.split(' ')[0] ?? fullName,
      email: payload.email.trim().toLowerCase(),
      password: payload.password,
      documentType: payload.documentType,
      documentNumber: payload.documentNumber,
      phone: payload.phone,
      koinks: 0,
    }
    saveUser(user)
    return { success: true, data: toPublicUser(user) }
  },
}
