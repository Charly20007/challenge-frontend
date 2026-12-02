import type { APIError, APIErrorName } from '~/types/api'

export const GENERIC_ERROR: APIError = {
  success: false,
  data: {
    name: 'SERVER_ERROR',
    title: 'Ocurrió un error',
    message: 'Tuvimos un problema procesando tu solicitud. Inténtalo nuevamente.',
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

/** Normaliza cualquier error (fetch, mock, runtime) al contrato APIError. */
export function toAPIError(error: unknown): APIError {
  if (isAPIError(error)) return error
  const data = (error as { data?: unknown })?.data
  if (isAPIError(data)) return data
  const nested = (data as { data?: unknown })?.data
  if (isAPIError(nested)) return nested
  return GENERIC_ERROR
}
