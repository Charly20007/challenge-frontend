import { describe, expect, it } from 'vitest'
import { useForm } from '~/composables/useForm'
import { isEmail, required } from '~/utils/validators'

describe('useForm', () => {
  const setup = () => useForm({ email: '', name: '' }, { email: [required('req'), isEmail], name: [required('req')] })

  it('no muestra errores hasta que el campo se toca', () => {
    const form = setup()
    expect(form.isValid.value).toBe(false)
    expect(form.errors.value.email).toBeNull()
    form.touch('email')
    expect(form.errors.value.email).toBe('req')
  })

  it('valida en tiempo real al cambiar el valor', () => {
    const form = setup()
    form.touch('email')
    form.values.email = 'malo'
    expect(form.errors.value.email).toBe('Ingresa un correo electrónico válido')
    form.values.email = 'ok@mail.com'
    expect(form.errors.value.email).toBeNull()
  })

  it('validate() muestra todos los errores', () => {
    const form = setup()
    expect(form.validate()).toBe(false)
    expect(form.errors.value.name).toBe('req')
    form.values.email = 'ok@mail.com'
    form.values.name = 'Ana'
    expect(form.validate()).toBe(true)
  })

  it('reset() restaura el estado inicial', () => {
    const form = setup()
    form.values.email = 'x'
    form.validate()
    form.reset()
    expect(form.values.email).toBe('')
    expect(form.errors.value.email).toBeNull()
  })
})
