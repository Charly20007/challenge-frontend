import type { APIResponse } from '~/types/api'
import type { Operation } from '~/types/operation'
import { apiError } from './errors'
import { delay, randomId } from './mock'

export const MAX_VOUCHER_SIZE = 10 * 1024 * 1024
/** Imágenes, Word y PDF, como indica el Figma. */
export const VOUCHER_TYPES = [
  'image/png',
  'image/jpeg',
  'image/webp',
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
]

type CreateOperationPayload = Omit<Operation, 'id' | 'createdAt' | 'status'>

/** Servicio simulado para registrar la operación con su constancia. */
export const operationService = {
  async create(payload: CreateOperationPayload): Promise<APIResponse<Operation>> {
    await delay(1200)
    if (!payload.voucher.name) {
      return apiError('SERVER_ERROR', 'Constancia inválida', 'No pudimos leer el archivo de tu constancia.')
    }
    return {
      success: true,
      data: { ...payload, id: randomId('KB-'), createdAt: new Date().toISOString(), status: 'PENDING_VALIDATION' },
    }
  },
}
