<script setup lang="ts">
defineProps<{ id: string; message?: string | null }>()
</script>

<template>
  <Transition name="fade">
    <p v-if="message" :id="id" class="mt-1.5 flex items-center gap-1 text-xs font-medium text-danger-600" role="alert">
      <svg class="size-3.5 shrink-0" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
        <path
          fill-rule="evenodd"
          d="M10 18a8 8 0 100-16 8 8 0 000 16zm-.75-11.5a.75.75 0 011.5 0v4a.75.75 0 01-1.5 0v-4zM10 14.5a1 1 0 100-2 1 1 0 000 2z"
          clip-rule="evenodd"
        />
      </svg>
      {{ message }}
    </p>
  </Transition>
</template>
