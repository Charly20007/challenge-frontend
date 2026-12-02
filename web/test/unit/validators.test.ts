import { describe, expect, it } from 'vitest'
import {
  getAge,
  isAdult,
  isDigits,
  isDocument,
  isEmail,
  isFullName,
  isName,
  isPassword,
  isPhone,
  required,
  runValidators,
} from '~/utils/validators'

describe('validators', () => {
  it('required rechaza vacíos y false', () => {
    const validate = required('obligatorio')
    expect(validate('')).toBe('obligatorio')
    expect(validate('   ')).toBe('obligatorio')
    expect(validate(false)).toBe('obligatorio')
    expect(validate(null)).toBe('obligatorio')
    expect(validate('ok')).toBeNull()
    expect(validate(true)).toBeNull()
  })

  it.each([
    ['ana@correo.com', true],
    ['ana.perez+1@sub.dominio.pe', true],
    ['ana@', false],
    ['ana@correo', false],
    ['ana correo@mail.com', false],
  ])('isEmail(%s) -> %s', (value, valid) => {
    expect(isEmail(value) === null).toBe(valid)
  })

  it.each([
    ['María José', true],
    ['Ñañez', true],
    ['Ana1', false],
    ['Ana-María', false],
    ['Ana  Luz', false],
    ['@na', false],
  ])('isName(%s) -> %s', (value, valid) => {
    expect(isName(value) === null).toBe(valid)
  })

  it('isPhone exige 9 dígitos', () => {
    expect(isPhone('987654321')).toBeNull()
    expect(isPhone('98765432')).not.toBeNull()
    expect(isPhone('98765432a')).not.toBeNull()
  })

  it('isDigits solo acepta dígitos', () => {
    expect(isDigits('0012345')).toBeNull()
    expect(isDigits('12-345')).not.toBeNull()
  })

  it('isDocument valida según el tipo de documento', () => {
    expect(isDocument(() => 'DNI')('12345678')).toBeNull()
    expect(isDocument(() => 'DNI')('1234567')).toBe('El DNI debe tener 8 dígitos')
    expect(isDocument(() => 'CE')('123456789')).toBeNull()
    expect(isDocument(() => 'CE')('12345678')).not.toBeNull()
    expect(isDocument(() => 'PASAPORTE')('AB123456')).toBeNull()
    expect(isDocument(() => 'PASAPORTE')('AB12345678901234')).not.toBeNull()
    expect(isDocument(() => 'PASAPORTE')('AB12-3456')).not.toBeNull()
  })

  it('getAge considera si ya cumplió años', () => {
    const today = new Date(2026, 11, 2)
    expect(getAge('02/12/2008', today)).toBe(18)
    expect(getAge('03/12/2008', today)).toBe(17)
    expect(getAge('2008-12-02', today)).toBe(18)
    expect(Number.isNaN(getAge('31/02/2000', today))).toBe(true)
  })

  it('isAdult solo permite mayores de edad', () => {
    const validate = isAdult(new Date(2026, 11, 2))
    expect(validate('02/12/2008')).toBeNull()
    expect(validate('03/12/2008')).toBe('Debes ser mayor de edad para registrarte')
    expect(validate('fecha')).toBe('Ingresa una fecha válida')
  })

  it('isPassword exige longitud, letras y números', () => {
    expect(isPassword('corta1')).not.toBeNull()
    expect(isPassword('solotexto')).not.toBeNull()
    expect(isPassword('Clave2026')).toBeNull()
  })

  it('runValidators devuelve el primer error', () => {
    expect(runValidators('', [required('A'), isEmail])).toBe('A')
    expect(runValidators('x', [required('A'), isEmail])).toBe('Ingresa un correo electrónico válido')
    expect(runValidators('a@b.co', [required('A'), isEmail])).toBeNull()
  })

  it('isFullName exige nombres y apellidos', () => {
    expect(isFullName('Ana')).toBe('Ingresa tus nombres y apellidos')
    expect(isFullName('Ana Pérez')).toBeNull()
  })
})
