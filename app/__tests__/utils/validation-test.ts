import { getAge, parseDisplayDate } from '@/utils/validation'

describe('validation utils', () => {
  it('parseDisplayDate valida fechas reales', () => {
    expect(parseDisplayDate('20/05/1995')).toEqual(new Date(1995, 4, 20))
    expect(parseDisplayDate('31/02/2000')).toBeNull()
    expect(parseDisplayDate('2000-01-01')).toBeNull()
  })

  it('getAge considera si ya cumplió años', () => {
    const today = new Date(2026, 11, 2)
    expect(getAge(new Date(2008, 11, 2), today)).toBe(18)
    expect(getAge(new Date(2008, 11, 3), today)).toBe(17)
  })
})
