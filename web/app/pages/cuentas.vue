<script setup lang="ts">
import { catalogService } from '~/services/catalog.service'
import { CURRENCY_LABEL, maskAccountNumber } from '~/utils/format'

definePageMeta({ middleware: 'auth', title: 'Cuentas bancarias' })
useHead({ title: 'Cuentas bancarias · Kambista' })

const accounts = useAccountsStore()
const drawerOpen = ref(false)

function remove(id: string) {
  if (confirm('¿Seguro que deseas eliminar esta cuenta?')) accounts.remove(id)
}
</script>

<template>
  <div class="mx-auto max-w-3xl">
    <div class="mb-6 flex justify-end">
      <BaseButton @click="drawerOpen = true"><AppIcon name="plus" :size="16" /> Agregar cuenta</BaseButton>
    </div>
    <div v-if="accounts.accounts.length === 0" class="flex flex-col items-center py-16 text-center">
      <IllustrationBadge icon="wallet" />
      <p class="mt-5 font-bold">Aún no tienes cuentas</p>
      <p class="mt-1 text-sm text-ink-500">Agrega una cuenta en soles o dólares para recibir tu cambio.</p>
    </div>
    <TransitionGroup v-else name="fade" tag="ul" class="space-y-3">
      <li v-for="account in accounts.accounts" :key="account.id" class="flex items-center gap-4 rounded-lg bg-white p-4 shadow-card">
        <span class="grid size-10 place-items-center rounded-md bg-ink-900 text-[10px] font-bold text-white uppercase">
          {{ catalogService.findBank(account.bankId)?.alias.slice(0, 4) }}
        </span>
        <div class="flex-1">
          <p class="text-sm font-semibold">
            {{ account.alias || 'Mi cuenta' }} - {{ catalogService.findBank(account.bankId)?.alias }} - {{ account.currency }}
          </p>
          <p class="text-xs text-ink-500">
            {{ catalogService.accountTypeLabel(account.accountType) }} · {{ CURRENCY_LABEL[account.currency] }} ·
            {{ maskAccountNumber(account.accountNumber) }}
          </p>
        </div>
        <button type="button" class="rounded p-1 text-danger-600 hover:bg-danger-100" :aria-label="`Eliminar cuenta ${account.alias}`" @click="remove(account.id)">
          <AppIcon name="trash" :size="18" />
        </button>
      </li>
    </TransitionGroup>
    <OperationAccountDrawer :open="drawerOpen" currency="PEN" @close="drawerOpen = false" @saved="drawerOpen = false" />
  </div>
</template>
