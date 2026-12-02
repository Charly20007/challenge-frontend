<script setup lang="ts">
const props = defineProps<{ current: number }>()

const STEPS = ['Completa', 'Transfiere', 'Envía constancia']
const progress = computed(() => `${(Math.min(props.current, STEPS.length - 1) / (STEPS.length - 1)) * 100}%`)
</script>

<template>
  <nav aria-label="Progreso de la operación" class="w-full max-w-md">
    <ol class="relative flex justify-between">
      <div class="absolute top-[5px] right-6 left-6 h-px bg-ink-300" aria-hidden="true">
        <div class="h-full bg-ink-900 transition-all duration-500" :style="{ width: progress }" />
      </div>
      <li
        v-for="(step, index) in STEPS"
        :key="step"
        class="relative flex w-24 flex-col items-center gap-1.5"
        :aria-current="index === current ? 'step' : undefined"
      >
        <span class="size-2.5 rounded-full transition-colors" :class="index <= current ? 'bg-ink-900' : 'bg-ink-300'" />
        <span class="text-[10px]" :class="index <= current ? 'font-bold text-ink-900' : 'text-ink-400'">{{ step }}</span>
      </li>
    </ol>
  </nav>
</template>
