import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import BaseInput from '~/components/base/BaseInput.vue'
import { onlyDigits } from '~/utils/format'

describe('BaseInput', () => {
  it('muestra el error accesible', async () => {
    const wrapper = await mountSuspended(BaseInput, {
      props: { label: 'Celular', modelValue: '', error: 'El celular debe tener 9 dígitos' },
    })
    expect(wrapper.find('[role="alert"]').text()).toContain('El celular debe tener 9 dígitos')
    expect(wrapper.find('input').attributes('aria-invalid')).toBe('true')
  })

  it('aplica el formatter mientras se escribe', async () => {
    const wrapper = await mountSuspended(BaseInput, {
      props: { label: 'Cuenta', modelValue: '', formatter: (v: string) => onlyDigits(v) },
    })
    await wrapper.find('input').setValue('12ab34')
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual(['1234'])
  })
})
