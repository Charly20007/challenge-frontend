<script setup lang="ts">
import { MAX_VOUCHER_SIZE, VOUCHER_TYPES } from '~/services/operation.service'
import { formatFileSize } from '~/utils/format'

defineProps<{ error?: string | null }>()
const file = defineModel<File | null>({ required: true })
const emit = defineEmits<{ invalid: [message: string] }>()

const dragging = ref(false)
const input = ref<HTMLInputElement>()
const id = useId()

function pick(candidate?: File | null) {
  if (!candidate) return
  if (!VOUCHER_TYPES.includes(candidate.type)) {
    emit('invalid', 'Formato no permitido. Sube una imagen, un Word o un PDF.')
    return
  }
  if (candidate.size > MAX_VOUCHER_SIZE) {
    emit('invalid', 'El archivo supera el máximo de 10 MB.')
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
  <div class="rounded-md border border-ink-200 p-4 text-left">
    <label :for="id" class="text-xs">Sube el archivo de tu constancia</label>
    <div
      class="mt-2 flex h-10 cursor-pointer items-center rounded-md border px-3 transition"
      :class="[dragging ? 'border-mint-600 bg-mint-100' : error ? 'border-danger-600' : 'border-ink-200 hover:border-ink-300']"
      role="button"
      tabindex="0"
      :aria-label="file ? `Cambiar archivo ${file.name}` : 'Selecciona archivo'"
      @click="input?.click()"
      @keydown.enter.prevent="input?.click()"
      @keydown.space.prevent="input?.click()"
      @dragover.prevent="dragging = true"
      @dragleave.prevent="dragging = false"
      @drop.prevent="onDrop"
    >
      <span class="flex-1 truncate text-center text-xs" :class="file ? 'font-semibold text-ink-900' : 'text-ink-400'">
        {{ file ? file.name : 'Selecciona archivo' }}
      </span>
      <AppIcon :name="file ? 'check' : 'image'" :size="18" :class="file ? 'text-mint-600' : 'text-ink-700'" />
    </div>
    <input
      :id="id"
      ref="input"
      type="file"
      class="sr-only"
      :accept="VOUCHER_TYPES.join(',')"
      data-testid="voucher-input"
      tabindex="-1"
      @change="pick(($event.target as HTMLInputElement).files?.[0]); ($event.target as HTMLInputElement).value = ''"
    />
    <p class="mt-1.5 text-[10px] text-ink-500">
      <template v-if="file">{{ formatFileSize(file.size) }} · </template>*Tamaño máximo permitido del archivo {{ formatFileSize(MAX_VOUCHER_SIZE).replace('.0', '') }}
    </p>
    <BaseFieldError :id="`${id}-error`" :message="error" />
  </div>
</template>
