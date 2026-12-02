<script setup lang="ts">
withDefaults(
  defineProps<{
    label: string
    options: { value: string; label: string }[]
    placeholder?: string
    error?: string | null
    disabled?: boolean
  }>(),
  { placeholder: 'Selecciona una opción', error: null, disabled: false },
)

const model = defineModel<string>({ required: true })
const emit = defineEmits<{ blur: [] }>()
const id = useId()
</script>

<template>
  <div>
    <label :for="id" class="mb-1.5 block text-xs font-semibold text-ink-700">{{ label }}</label>
    <div class="relative">
      <select
        :id="id"
        v-model="model"
        :disabled="disabled"
        :aria-invalid="!!error"
        :aria-describedby="error ? `${id}-error` : undefined"
        class="w-full appearance-none rounded-xl border bg-white py-3 pr-10 pl-4 text-sm transition outline-none focus:ring-4"
        :class="[
          error ? 'border-danger-600 focus:ring-danger-100' : 'border-ink-100 focus:border-mint-500 focus:ring-mint-100',
          model ? 'text-ink-900' : 'text-ink-300',
        ]"
        @blur="emit('blur')"
        @change="emit('blur')"
      >
        <option value="" disabled>{{ placeholder }}</option>
        <option v-for="option in options" :key="option.value" :value="option.value" class="text-ink-900">
          {{ option.label }}
        </option>
      </select>
      <svg
        class="pointer-events-none absolute inset-y-0 right-4 my-auto size-4 text-ink-500"
        viewBox="0 0 20 20"
        fill="currentColor"
        aria-hidden="true"
      >
        <path
          fill-rule="evenodd"
          d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
          clip-rule="evenodd"
        />
      </svg>
    </div>
    <BaseFieldError :id="`${id}-error`" :message="error" />
  </div>
</template>
