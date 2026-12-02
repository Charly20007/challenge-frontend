import { defineStore } from 'pinia'
import { authService } from '~/services/auth.service'
import { toAPIError } from '~/services/errors'
import type { APIError } from '~/types/api'
import type { LoginPayload, RegisterPayload, User } from '~/types/auth'

export const useAuthStore = defineStore('auth', () => {
  // La sesión vive en una cookie para que el middleware funcione también en SSR
  const session = useCookie<User | null>('kb_session', {
    default: () => null,
    maxAge: 60 * 60 * 8,
    sameSite: 'lax',
  })

  const user = computed(() => session.value)
  const isAuthenticated = computed(() => session.value !== null)
  const loading = ref(false)
  const error = ref<APIError | null>(null)

  async function run(action: () => ReturnType<typeof authService.login>): Promise<boolean> {
    loading.value = true
    error.value = null
    try {
      const response = await action()
      if (!response.success) {
        error.value = response
        return false
      }
      session.value = response.data
      return true
    } catch (e) {
      error.value = toAPIError(e)
      return false
    } finally {
      loading.value = false
    }
  }

  const login = (payload: LoginPayload) => run(() => authService.login(payload))
  const register = (payload: RegisterPayload) => run(() => authService.register(payload))

  function logout() {
    session.value = null
  }

  function clearError() {
    error.value = null
  }

  return { user, isAuthenticated, loading, error, login, register, logout, clearError }
})
