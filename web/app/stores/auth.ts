import { defineStore } from 'pinia'
import { authService } from '~/services/auth.service'
import { toAPIError } from '~/services/errors'
import type { APIError, APIResponse } from '~/types/api'
import type { Credentials, LoginPayload, PersonalData, User } from '~/types/auth'

export const useAuthStore = defineStore('auth', () => {
  // La sesión vive en una cookie para que el middleware funcione también en SSR
  const session = useCookie<User | null>('kb_session', {
    default: () => null,
    maxAge: 60 * 60 * 8,
    sameSite: 'lax',
  })

  const user = computed(() => session.value)
  const isAuthenticated = computed(() => !!session.value)
  /** Correo y contraseña del paso "Crea tu cuenta", a la espera de los datos personales. */
  const pendingCredentials = ref<Credentials | null>(null)
  const loading = ref(false)
  const error = ref<APIError | null>(null)

  async function run(action: () => Promise<APIResponse<User>>): Promise<boolean> {
    loading.value = true
    error.value = null
    try {
      const response = await action()
      if (!response.success) {
        error.value = response
        return false
      }
      session.value = response.data
      pendingCredentials.value = null
      return true
    } catch (e) {
      error.value = toAPIError(e)
      return false
    } finally {
      loading.value = false
    }
  }

  const login = (payload: LoginPayload) => run(() => authService.login(payload))

  async function startRegistration(credentials: Credentials): Promise<boolean> {
    loading.value = true
    error.value = null
    try {
      if (await authService.isEmailTaken(credentials.email)) {
        error.value = {
          success: false,
          data: { name: 'DUPLICATE_EMAIL', title: 'Correo en uso', message: 'Ya existe una cuenta registrada con este correo.' },
        }
        return false
      }
      pendingCredentials.value = { ...credentials }
      return true
    } finally {
      loading.value = false
    }
  }

  function completeRegistration(data: PersonalData): Promise<boolean> {
    const credentials = pendingCredentials.value
    if (!credentials) {
      error.value = toAPIError(null)
      return Promise.resolve(false)
    }
    return run(() => authService.register({ ...credentials, ...data }))
  }

  function cancelRegistration() {
    pendingCredentials.value = null
    error.value = null
  }

  function logout() {
    session.value = null
  }

  function clearError() {
    error.value = null
  }

  return {
    user,
    isAuthenticated,
    pendingCredentials,
    loading,
    error,
    login,
    startRegistration,
    completeRegistration,
    cancelRegistration,
    logout,
    clearError,
  }
})
