import type { APIResponse } from '~/types/api'
import type { Operation } from '~/types/operation'
import { apiError } from './errors'
import { delay, randomId } from './mock'

export const MAX_VOUCHER_SIZE = 5 * 1024 * 1024
export const VOUCHER_TYPES = ['image/png', 'image/jpeg', 'image/webp', 'application/pdf']

type CreateOperationPayload = Omit<Operation, 'id' | 'createdAt' | 'status'>

/** Servicio simulado para registrar la operación con su voucher. */
export const operationService = {
  async create(payload: CreateOperationPayload): Promise<APIResponse<Operation>> {
    await delay(1200)
    if (!payload.operationNumber) {
      return apiError('SERVER_ERROR', 'Operación inválida', 'Falta el número de operación del voucher.')
    }
    return {
      success: true,
      data: {
        ...payload,
        id: randomId('KB-'),
        createdAt: new Date().toISOString(),
        status: 'PENDING_VALIDATION',
      },
    }
  },
}
