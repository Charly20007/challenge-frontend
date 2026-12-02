import type { APIError, APIErrorName } from '@/types/api'

export const GENERIC_ERROR: APIError = {
  success: false,
  data: {
    name: 'SERVER_ERROR',
    title: 'Ocurrió un error',
    message: 'Tuvimos un problema procesando tu solicitud. Inténtalo nuevamente.',
  },
}

export const NETWORK_ERROR: APIError = {
  success: false,
  data: {
    name: 'SERVER_ERROR',
    title: 'Sin conexión',
    message: 'No pudimos conectarnos con el servidor. Revisa tu conexión a internet.',
  },
}

export function apiError(name: APIErrorName, title: string, message: string): APIError {
  return { success: false, data: { name, title, message } }
}

export function isAPIError(value: unknown): value is APIError {
  return (
    typeof value === 'object' &&
    value !== null &&
    (value as APIError).success === false &&
    typeof (value as APIError).data?.name === 'string'
  )
}

/** Normaliza cualquier error al contrato APIError. */
export function toAPIError(error: unknown): APIError {
  if (isAPIError(error)) return error
  const responseData = (error as { response?: { data?: unknown } })?.response?.data
  if (isAPIError(responseData)) return responseData
  return GENERIC_ERROR
}
