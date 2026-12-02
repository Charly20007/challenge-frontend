<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    label?: string
    type?: string
    placeholder?: string
    error?: string | null
    hint?: string
    autocomplete?: string
    inputmode?: 'text' | 'numeric' | 'decimal' | 'email' | 'tel'
    maxlength?: number
    disabled?: boolean
    /** Etiqueta accesible cuando no se muestra label. */
    ariaLabel?: string
    /** Transforma el valor mientras se escribe (p. ej. dejar solo dígitos). */
    formatter?: (value: string) => string
  }>(),
  {
    label: undefined,
    type: 'text',
    placeholder: undefined,
    error: null,
    hint: undefined,
    autocomplete: undefined,
    inputmode: undefined,
    maxlength: undefined,
    disabled: false,
    ariaLabel: undefined,
    formatter: undefined,
  },
)

const model = defineModel<string>({ required: true })
const emit = defineEmits<{ blur: [] }>()

const id = useId()
const showPassword = ref(false)
const inputType = computed(() => (props.type === 'password' && showPassword.value ? 'text' : props.type))

function onInput(event: Event) {
  const target = event.target as HTMLInputElement
  const value = props.formatter ? props.formatter(target.value) : target.value
  if (value !== target.value) target.value = value
  model.value = value
}
</script>

<template>
  <div>
    <label v-if="label" :for="id" class="mb-1.5 block text-xs text-ink-700">{{ label }}</label>
    <div class="relative">
      <input
        :id="id"
        :value="model"
        :type="inputType"
        :placeholder="placeholder"
        :autocomplete="autocomplete"
        :inputmode="inputmode"
        :maxlength="maxlength"
        :disabled="disabled"
        :aria-label="ariaLabel"
        :aria-invalid="!!error"
        :aria-describedby="error ? `${id}-error` : hint ? `${id}-hint` : undefined"
        class="h-10 w-full rounded-md border bg-white px-3 text-[13px] text-ink-900 transition outline-none placeholder:text-ink-300 disabled:bg-ink-50"
        :class="[error ? 'border-danger-600' : 'border-ink-200 focus:border-mint-600', type === 'password' && 'pr-10']"
        @input="onInput"
        @blur="emit('blur')"
      />
      <button
        v-if="type === 'password'"
        type="button"
        class="absolute inset-y-0 right-3 my-auto h-fit text-ink-700 hover:text-ink-900"
        :aria-label="showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'"
        @click="showPassword = !showPassword"
      >
        <AppIcon :name="showPassword ? 'eye-off' : 'eye'" :size="18" />
      </button>
    </div>
    <p v-if="hint && !error" :id="`${id}-hint`" class="mt-1 text-[11px] text-ink-500">{{ hint }}</p>
    <BaseFieldError :id="`${id}-error`" :message="error" />
  </div>
</template>
