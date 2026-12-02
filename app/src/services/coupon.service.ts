import type { APIResponse } from '@/types/api'
import type { Coupon } from '@/types/exchange'
import { apiError } from './errors'
import { delay } from './mock'

/** Cupones de demostración (el reto no provee API de cupones). */
const COUPONS: Coupon[] = [{ code: 'MICASA21', rateImprovement: 0.011 }]

export const couponService = {
  async validate(code: string): Promise<APIResponse<Coupon>> {
    await delay(500)
    const coupon = COUPONS.find((c) => c.code === code.trim().toUpperCase())
    if (!coupon) return apiError('SERVER_ERROR', 'Cupón inválido', 'El cupón ingresado no existe o ya expiró.')
    return { success: true, data: coupon }
  },
}
