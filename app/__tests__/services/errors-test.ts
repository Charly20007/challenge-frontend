import { GENERIC_ERROR, toAPIError } from '@/services/errors'

describe('toAPIError', () => {
  const apiError = { success: false, data: { name: 'SERVER_ERROR', title: 't', message: 'm' } }

  it('respeta errores que ya cumplen el contrato', () => {
    expect(toAPIError(apiError)).toBe(apiError)
  })

  it('extrae el error de una respuesta de Axios', () => {
    expect(toAPIError({ response: { data: apiError } })).toBe(apiError)
  })

  it('usa un error genérico en cualquier otro caso', () => {
    expect(toAPIError(new Error('boom'))).toBe(GENERIC_ERROR)
  })
})
