<script setup lang="ts">
defineProps<{ error?: string | null }>()
const model = defineModel<boolean>({ required: true })
const id = useId()
</script>

<template>
  <div>
    <label :for="id" class="flex cursor-pointer items-start gap-2 text-[11px] text-ink-700">
      <input
        :id="id"
        v-model="model"
        type="checkbox"
        class="mt-px size-3.5 shrink-0 accent-ink-900"
        :aria-invalid="!!error"
        :aria-describedby="error ? `${id}-error` : undefined"
      />
      <span><slot /></span>
    </label>
    <BaseFieldError :id="`${id}-error`" :message="error" />
  </div>
</template>
