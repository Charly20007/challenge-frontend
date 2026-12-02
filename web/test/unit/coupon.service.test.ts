import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { couponService } from '~/services/coupon.service'

describe('couponService (mock)', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())

  it('acepta MICASA21 sin importar mayúsculas y rechaza otros', async () => {
    const valid = couponService.validate(' micasa21 ')
    const invalid = couponService.validate('NOEXISTE')
    await vi.runAllTimersAsync()
    await expect(valid).resolves.toMatchObject({ success: true, data: { code: 'MICASA21', rateImprovement: 0.011 } })
    await expect(invalid).resolves.toMatchObject({ success: false })
  })
})
