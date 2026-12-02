<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    label: string
    type?: string
    placeholder?: string
    error?: string | null
    hint?: string
    autocomplete?: string
    inputmode?: 'text' | 'numeric' | 'decimal' | 'email' | 'tel'
    maxlength?: number
    disabled?: boolean
    /** Transforma el valor mientras se escribe (p. ej. dejar solo dígitos). */
    formatter?: (value: string) => string
  }>(),
  {
    type: 'text',
    placeholder: undefined,
    error: null,
    hint: undefined,
    autocomplete: undefined,
    inputmode: undefined,
    maxlength: undefined,
    disabled: false,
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
    <label :for="id" class="mb-1.5 block text-xs font-semibold text-ink-700">{{ label }}</label>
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
        :aria-invalid="!!error"
        :aria-describedby="error ? `${id}-error` : hint ? `${id}-hint` : undefined"
        class="w-full rounded-xl border bg-white px-4 py-3 text-sm text-ink-900 transition outline-none placeholder:text-ink-300 focus:ring-4 disabled:bg-ink-50"
        :class="
          error
            ? 'border-danger-600 focus:ring-danger-100'
            : 'border-ink-100 focus:border-mint-500 focus:ring-mint-100'
        "
        @input="onInput"
        @blur="emit('blur')"
      />
      <button
        v-if="type === 'password'"
        type="button"
        class="absolute inset-y-0 right-3 my-auto h-fit rounded px-1 text-xs font-semibold text-ink-500 hover:text-ink-900"
        :aria-label="showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'"
        @click="showPassword = !showPassword"
      >
        {{ showPassword ? 'Ocultar' : 'Ver' }}
      </button>
    </div>
    <p v-if="hint && !error" :id="`${id}-hint`" class="mt-1.5 text-xs text-ink-500">{{ hint }}</p>
    <BaseFieldError :id="`${id}-error`" :message="error" />
  </div>
</template>
