<script setup lang="ts">
definePageMeta({ middleware: 'operation-step', operationStep: 'voucher', backTo: '/operacion/transferencia' })
useHead({ title: 'Envía tu constancia · Kambista' })

const operation = useOperationStore()
const file = ref<File | null>(null)
const fileError = ref<string | null>(null)
const submitted = ref(false)

watch(file, () => (fileError.value = null))

const visibleError = computed(() => fileError.value ?? (submitted.value && !file.value ? 'Adjunta la constancia de tu transferencia' : null))

async function onSubmit() {
  submitted.value = true
  if (!file.value) return
  const ok = await operation.submit(file.value)
  if (ok) await navigateTo('/operacion/exito')
}
</script>

<template>
  <form class="mx-auto max-w-sm" novalidate @submit.prevent="onSubmit">
    <section class="rounded-lg bg-white px-6 py-6 text-center shadow-card">
      <IllustrationBadge icon="document" class="mx-auto" />
      <h1 class="mt-4 text-lg font-bold">Envía tu constancia</h1>
      <p class="mt-2 text-sm">Adjunta la constancia de tu transferencia para poder verificar tu operación.</p>

      <div class="mt-5">
        <OperationVoucherUpload v-model="file" :error="visibleError" @invalid="(message) => (fileError = message)" />
      </div>

      <div class="mt-5 text-left text-xs">
        <p>Recuerda:</p>
        <ul class="mt-1 list-disc space-y-0.5 pl-5">
          <li>El voucher enviado debe tener el <strong>monto, datos del beneficiario, fecha y hora.</strong></li>
          <li>El voucher debe ser legible</li>
          <li>Archivos permitidos <strong>imágenes, word y PDF</strong></li>
        </ul>
      </div>

      <Transition name="fade">
        <BaseAlert v-if="operation.error" class="mt-4 text-left" :title="operation.error.data.title" :message="operation.error.data.message" />
      </Transition>
    </section>

    <BaseButton type="submit" block class="mt-6" :loading="operation.submitting" :disabled="!file">Enviar constancia</BaseButton>
  </form>
</template>
