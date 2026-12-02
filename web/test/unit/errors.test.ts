import { describe, expect, it } from 'vitest'
import { GENERIC_ERROR, toAPIError } from '~/services/errors'

describe('toAPIError', () => {
  const apiError = { success: false, data: { name: 'SERVER_ERROR', title: 't', message: 'm' } }

  it('devuelve el error si ya cumple el contrato', () => {
    expect(toAPIError(apiError)).toBe(apiError)
  })

  it('extrae el error de una respuesta de $fetch (FetchError.data)', () => {
    expect(toAPIError({ data: apiError })).toBe(apiError)
    expect(toAPIError({ data: { data: apiError } })).toBe(apiError)
  })

  it('usa un error genérico para cualquier otro caso', () => {
    expect(toAPIError(new Error('boom'))).toBe(GENERIC_ERROR)
    expect(toAPIError(undefined)).toBe(GENERIC_ERROR)
  })
})
