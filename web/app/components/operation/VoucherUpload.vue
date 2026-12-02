<script setup lang="ts">
import { MAX_VOUCHER_SIZE, VOUCHER_TYPES } from '~/services/operation.service'
import { formatFileSize } from '~/utils/format'

defineProps<{ error?: string | null }>()
const file = defineModel<File | null>({ required: true })
const emit = defineEmits<{ invalid: [message: string] }>()

const dragging = ref(false)
const preview = ref<string | null>(null)
const input = ref<HTMLInputElement>()

watch(file, (value, _old, onCleanup) => {
  preview.value = value && value.type.startsWith('image/') ? URL.createObjectURL(value) : null
  const url = preview.value
  onCleanup(() => url && URL.revokeObjectURL(url))
})

function pick(candidate?: File | null) {
  if (!candidate) return
  if (!VOUCHER_TYPES.includes(candidate.type)) {
    emit('invalid', 'Formato no permitido. Sube una imagen (PNG, JPG, WEBP) o un PDF.')
    return
  }
  if (candidate.size > MAX_VOUCHER_SIZE) {
    emit('invalid', `El archivo supera el máximo de ${formatFileSize(MAX_VOUCHER_SIZE)}.`)
    return
  }
  file.value = candidate
}

function onDrop(event: DragEvent) {
  dragging.value = false
  pick(event.dataTransfer?.files?.[0])
}
</script>

<template>
  <div>
    <p class="mb-1.5 text-xs font-semibold text-ink-700">Voucher de la transferencia</p>
    <div
      v-if="!file"
      class="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-10 text-center transition"
      :class="[
        dragging ? 'border-mint-500 bg-mint-100' : error ? 'border-danger-600 bg-danger-100/40' : 'border-ink-100 hover:border-mint-500',
      ]"
      role="button"
      tabindex="0"
      aria-label="Seleccionar archivo del voucher"
      @click="input?.click()"
      @keydown.enter.prevent="input?.click()"
      @keydown.space.prevent="input?.click()"
      @dragover.prevent="dragging = true"
      @dragleave.prevent="dragging = false"
      @drop.prevent="onDrop"
    >
      <svg class="size-10 text-mint-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
        <path stroke-linecap="round" stroke-linejoin="round" d="M12 16V4m0 0l-4 4m4-4l4 4M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2" />
      </svg>
      <p class="mt-3 text-sm font-bold">Arrastra tu voucher aquí o <span class="text-mint-600 underline">búscalo</span></p>
      <p class="mt-1 text-xs text-ink-500">PNG, JPG, WEBP o PDF · Máx. {{ formatFileSize(MAX_VOUCHER_SIZE) }}</p>
    </div>
    <div v-else class="flex items-center gap-4 rounded-2xl border border-ink-100 p-3">
      <img v-if="preview" :src="preview" alt="Vista previa del voucher" class="size-16 rounded-xl object-cover" />
      <div v-else class="grid size-16 place-items-center rounded-xl bg-ink-50 text-xs font-bold text-ink-500">PDF</div>
      <div class="min-w-0 flex-1">
        <p class="truncate text-sm font-bold">{{ file.name }}</p>
        <p class="text-xs text-ink-500">{{ formatFileSize(file.size) }}</p>
      </div>
      <button type="button" class="rounded-lg px-3 py-1.5 text-xs font-bold text-danger-600 hover:bg-danger-100" @click="file = null">
        Quitar
      </button>
    </div>
    <input
      ref="input"
      type="file"
      class="sr-only"
      :accept="VOUCHER_TYPES.join(',')"
      data-testid="voucher-input"
      tabindex="-1"
      @change="pick(($event.target as HTMLInputElement).files?.[0]); ($event.target as HTMLInputElement).value = ''"
    />
    <BaseFieldError id="voucher-error" :message="error" />
  </div>
</template>
