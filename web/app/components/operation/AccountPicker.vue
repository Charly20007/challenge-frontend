<script setup lang="ts">
import { catalogService } from '~/services/catalog.service'
import type { BankAccount } from '~/types/catalog'
import type { Currency } from '~/types/exchange'
import { maskAccountNumber } from '~/utils/format'

/** Selector de cuenta destino: campo + modal "Cuentas Soles/Dólares" del Figma. */
const props = defineProps<{ currency: Currency; error?: string | null }>()
const model = defineModel<string>({ required: true })
const emit = defineEmits<{ touch: [] }>()

const accounts = useAccountsStore()
const options = computed(() => accounts.byCurrency(props.currency))
const selected = computed(() => accounts.find(model.value))

const modalOpen = ref(false)
const drawerOpen = ref(false)
const id = useId()

function title(account: BankAccount) {
  return `${account.alias || 'Mi cuenta'} - ${catalogService.findBank(account.bankId)?.alias} - ${account.currency}`
}

function choose(account: BankAccount) {
  model.value = account.id
  modalOpen.value = false
  emit('touch')
}

function openDrawer() {
  modalOpen.value = false
  drawerOpen.value = true
}

function onSaved(account: BankAccount) {
  drawerOpen.value = false
  if (account.currency === props.currency) choose(account)
}

function close() {
  modalOpen.value = false
  emit('touch')
}
</script>

<template>
  <div>
    <label :for="id" class="mb-1.5 block text-xs text-ink-700">¿En qué cuenta deseas recibir tu dinero?</label>
    <button
      :id="id"
      type="button"
      class="flex h-10 w-full items-center justify-between rounded-md border bg-white px-3 text-left text-[13px] transition"
      :class="[error ? 'border-danger-600' : 'border-ink-200 hover:border-ink-300', selected ? 'text-ink-900' : 'text-ink-300']"
      :aria-invalid="!!error"
      aria-haspopup="dialog"
      data-testid="destination-account"
      @click="modalOpen = true"
    >
      {{ selected ? title(selected) : 'Selecciona' }}
      <AppIcon name="chevron-down" :size="16" class="text-ink-700" />
    </button>
    <BaseFieldError :id="`${id}-error`" :message="error" />

    <BaseModal :open="modalOpen" :title="`Cuentas ${currency === 'USD' ? 'Dólares' : 'Soles'}`" subtitle="Selecciona tu cuenta de destino" @close="close">
      <ul class="max-h-72 overflow-y-auto">
        <li v-for="account in options" :key="account.id">
          <button
            type="button"
            class="w-full border-b border-ink-100 px-4 py-3 text-left hover:bg-ink-50"
            :class="{ 'bg-ink-100': account.id === model }"
            @click="choose(account)"
          >
            <span class="block text-sm">{{ title(account) }}</span>
            <span class="block text-[11px] text-ink-400">{{ maskAccountNumber(account.accountNumber) }}</span>
          </button>
        </li>
        <li v-if="options.length === 0" class="px-4 py-4 text-xs text-ink-500">
          Aún no tienes cuentas en {{ currency === 'USD' ? 'dólares' : 'soles' }}.
        </li>
      </ul>
      <button type="button" class="flex w-full items-center gap-3 px-4 py-4 text-sm hover:bg-ink-50" @click="openDrawer">
        <span class="grid size-6 place-items-center rounded border border-ink-900"><AppIcon name="plus" :size="14" /></span>
        Agregar cuenta
      </button>
    </BaseModal>

    <OperationAccountDrawer :open="drawerOpen" :currency="currency" @close="drawerOpen = false" @saved="onSaved" />
  </div>
</template>
