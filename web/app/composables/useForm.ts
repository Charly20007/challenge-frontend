import type { Validator } from '~/utils/validators'
import { runValidators } from '~/utils/validators'

type Rules<T> = { [K in keyof T]?: Validator<T[K]>[] }

/**
 * Manejo de formularios con validación en tiempo real.
 * Un campo muestra su error desde que el usuario lo modifica o lo abandona (touched),
 * o después de intentar enviar el formulario.
 */
export function useForm<T extends Record<string, unknown>>(initial: T, rules: Rules<T>) {
  const values = reactive({ ...initial }) as T
  const touched = reactive<Partial<Record<keyof T, boolean>>>({})
  const submitted = ref(false)

  const allErrors = computed(() => {
    const result = {} as Record<keyof T, string | null>
    for (const key of Object.keys(values) as (keyof T)[]) {
      const validators = rules[key] ?? []
      result[key] = runValidators(values[key], validators as Validator<T[typeof key]>[])
    }
    return result
  })

  /** Errores visibles para el usuario. */
  const errors = computed(() => {
    const result = {} as Record<keyof T, string | null>
    for (const key of Object.keys(allErrors.value) as (keyof T)[]) {
      result[key] = submitted.value || touched[key] ? allErrors.value[key] : null
    }
    return result
  })

  const isValid = computed(() => Object.values(allErrors.value).every((error) => !error))

  function touch(field: keyof T) {
    ;(touched as Record<keyof T, boolean>)[field] = true
  }

  /** Marca todo como enviado y devuelve si el formulario es válido. */
  function validate(): boolean {
    submitted.value = true
    return isValid.value
  }

  function reset() {
    Object.assign(values, initial)
    for (const key of Object.keys(touched)) delete (touched as Record<string, boolean>)[key]
    submitted.value = false
  }

  return { values, errors, isValid, touch, validate, reset }
}
