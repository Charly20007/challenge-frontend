import { couponService } from '@/services/coupon.service'

jest.mock('@/services/mock', () => ({ delay: () => Promise.resolve(), randomId: () => 'X' }))

describe('couponService (mock)', () => {
  it('acepta el cupón MICASA21 sin importar mayúsculas', async () => {
    await expect(couponService.validate(' micasa21 ')).resolves.toMatchObject({ success: true, data: { code: 'MICASA21' } })
  })

  it('rechaza cupones inexistentes', async () => {
    await expect(couponService.validate('NOEXISTE')).resolves.toMatchObject({ success: false })
  })
})
