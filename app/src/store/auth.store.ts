import { create } from 'zustand'
import { authService } from '@/services/auth.service'
import { toAPIError } from '@/services/errors'
import type { APIError, APIResponse } from '@/types/api'
import type { Credentials, LoginPayload, PersonalData, User } from '@/types/auth'

interface AuthState {
  user: User | null
  /** Correo y contraseña del paso 1 del registro, a la espera de los datos personales. */
  pendingCredentials: Credentials | null
  loading: boolean
  error: APIError | null
  login: (payload: LoginPayload) => Promise<boolean>
  startRegistration: (credentials: Credentials) => Promise<boolean>
  completeRegistration: (data: PersonalData) => Promise<boolean>
  cancelRegistration: () => void
  logout: () => void
  clearError: () => void
}

export const useAuthStore = create<AuthState>()((set, get) => {
  async function run(action: () => Promise<APIResponse<User>>) {
    set({ loading: true, error: null })
    try {
      const response = await action()
      if (!response.success) {
        set({ error: response })
        return false
      }
      set({ user: response.data, pendingCredentials: null })
      return true
    } catch (error) {
      set({ error: toAPIError(error) })
      return false
    } finally {
      set({ loading: false })
    }
  }

  return {
    user: null,
    pendingCredentials: null,
    loading: false,
    error: null,

    login: (payload) => run(() => authService.login(payload)),

    async startRegistration(credentials) {
      set({ loading: true, error: null })
      try {
        if (await authService.isEmailTaken(credentials.email)) {
          set({
            error: {
              success: false,
              data: { name: 'DUPLICATE_EMAIL', title: 'Correo en uso', message: 'Ya existe una cuenta registrada con este correo.' },
            },
          })
          return false
        }
        set({ pendingCredentials: credentials })
        return true
      } finally {
        set({ loading: false })
      }
    },

    completeRegistration(data) {
      const credentials = get().pendingCredentials
      if (!credentials) {
        set({ error: toAPIError(null) })
        return Promise.resolve(false)
      }
      return run(() => authService.register({ ...credentials, ...data }))
    },

    cancelRegistration: () => set({ pendingCredentials: null, error: null }),
    logout: () => set({ user: null, error: null }),
    clearError: () => set({ error: null }),
  }
})
