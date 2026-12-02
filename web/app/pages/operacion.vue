<script setup lang="ts">
definePageMeta({ middleware: 'auth' })

const route = useRoute()
const operation = useOperationStore()

const STEP_INDEX: Record<string, number> = { details: 0, transfer: 1, voucher: 2, success: 3 }
const current = computed(() => STEP_INDEX[route.meta.operationStep as string] ?? 0)
</script>

<template>
  <div class="mx-auto max-w-6xl px-4 py-10 sm:px-6">
    <OperationStepper :current="current" class="mx-auto max-w-2xl" />
    <div class="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
      <BaseCard>
        <NuxtPage />
      </BaseCard>
      <aside v-if="operation.quote" class="lg:sticky lg:top-6 lg:self-start">
        <OperationQuoteSummary :quote="operation.quote" />
      </aside>
    </div>
  </div>
</template>
