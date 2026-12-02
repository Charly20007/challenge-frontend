<script setup lang="ts">
const props = defineProps<{ current: number }>()

const STEPS = ['Datos', 'Transferencia', 'Voucher', 'Listo']
const progress = computed(() => `${(props.current / (STEPS.length - 1)) * 100}%`)
</script>

<template>
  <nav aria-label="Progreso de la operación">
    <ol class="relative flex justify-between">
      <div class="absolute top-4 right-4 left-4 h-0.5 bg-ink-100" aria-hidden="true">
        <div class="h-full bg-mint-500 transition-all duration-500" :style="{ width: progress }" />
      </div>
      <li
        v-for="(step, index) in STEPS"
        :key="step"
        class="relative flex flex-col items-center gap-2"
        :aria-current="index === current ? 'step' : undefined"
      >
        <span
          class="grid size-8 place-items-center rounded-full text-xs font-bold transition-colors duration-300"
          :class="
            index < current
              ? 'bg-mint-500 text-ink-900'
              : index === current
                ? 'bg-ink-900 text-white ring-4 ring-mint-100'
                : 'border-2 border-ink-100 bg-white text-ink-300'
          "
        >
          <svg v-if="index < current" class="size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path fill-rule="evenodd" d="M16.7 5.3a1 1 0 010 1.4l-8 8a1 1 0 01-1.4 0l-4-4a1 1 0 111.4-1.4L8 12.58l7.3-7.3a1 1 0 011.4 0z" clip-rule="evenodd" />
          </svg>
          <template v-else>{{ index + 1 }}</template>
        </span>
        <span class="text-xs font-semibold" :class="index <= current ? 'text-ink-900' : 'text-ink-300'">{{ step }}</span>
      </li>
    </ol>
  </nav>
</template>
