<script setup lang="ts">
defineProps<{ id: string; message?: string | null }>()
</script>

<template>
  <Transition name="fade">
    <p v-if="message" :id="id" class="mt-1 text-[11px] font-medium text-danger-600" role="alert">{{ message }}</p>
  </Transition>
</template>
