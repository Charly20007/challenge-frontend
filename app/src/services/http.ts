import axios, { AxiosError } from 'axios'
import { NETWORK_ERROR, toAPIError } from './errors'

export const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL ?? 'https://api.kambista.com/v1'

export const http = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10_000,
  headers: { Accept: 'application/json' },
})

// Todas las respuestas con error se convierten al contrato APIError
http.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    if (axios.isCancel(error)) return Promise.reject(error)
    if (error instanceof AxiosError && !error.response) return Promise.reject(NETWORK_ERROR)
    return Promise.reject(toAPIError(error))
  },
)
