import { create } from 'zustand'
import { authService } from '@/services/auth.service'
import { toAPIError } from '@/services/errors'
import type { APIError, APIResponse } from '@/types/api'
import type { LoginPayload, RegisterPayload, User } from '@/types/auth'

interface AuthState {
  user: User | null
  loading: boolean
  error: APIError | null
  login: (payload: LoginPayload) => Promise<boolean>
  register: (payload: RegisterPayload) => Promise<boolean>
  logout: () => void
  clearError: () => void
}

export const useAuthStore = create<AuthState>()((set) => {
  async function run(action: () => Promise<APIResponse<User>>) {
    set({ loading: true, error: null })
    try {
      const response = await action()
      if (!response.success) {
        set({ error: response })
        return false
      }
      set({ user: response.data })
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
    loading: false,
    error: null,
    login: (payload) => run(() => authService.login(payload)),
    register: (payload) => run(() => authService.register(payload)),
    logout: () => set({ user: null, error: null }),
    clearError: () => set({ error: null }),
  }
})
