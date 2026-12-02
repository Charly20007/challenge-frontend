<script setup lang="ts">
withDefaults(
  defineProps<{
    label?: string
    options: { value: string; label: string }[]
    placeholder?: string
    error?: string | null
    disabled?: boolean
    ariaLabel?: string
  }>(),
  { label: undefined, placeholder: 'Selecciona', error: null, disabled: false, ariaLabel: undefined },
)

const model = defineModel<string>({ required: true })
const emit = defineEmits<{ blur: [] }>()
const id = useId()
</script>

<template>
  <div>
    <label v-if="label" :for="id" class="mb-1.5 block text-xs text-ink-700">{{ label }}</label>
    <div class="relative">
      <select
        :id="id"
        v-model="model"
        :disabled="disabled"
        :aria-label="ariaLabel"
        :aria-invalid="!!error"
        :aria-describedby="error ? `${id}-error` : undefined"
        class="h-10 w-full appearance-none rounded-md border bg-white pr-9 pl-3 text-[13px] transition outline-none"
        :class="[error ? 'border-danger-600' : 'border-ink-200 focus:border-mint-600', model ? 'text-ink-900' : 'text-ink-300']"
        @blur="emit('blur')"
        @change="emit('blur')"
      >
        <option value="" disabled>{{ placeholder }}</option>
        <option v-for="option in options" :key="option.value" :value="option.value" class="text-ink-900">
          {{ option.label }}
        </option>
      </select>
      <AppIcon name="chevron-down" :size="16" class="pointer-events-none absolute inset-y-0 right-3 my-auto text-ink-700" />
    </div>
    <BaseFieldError :id="`${id}-error`" :message="error" />
  </div>
</template>
