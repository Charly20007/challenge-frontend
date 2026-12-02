<script setup lang="ts">
import { ACCOUNT_TYPES } from '~/services/catalog.service'
import type { AccountType, Bank } from '~/types/catalog'
import type { DestinationAccount } from '~/types/operation'
import { onlyDigits } from '~/utils/format'

/** Campos de la cuenta bancaria de destino (presentacional, los errores llegan por props). */
defineProps<{
  banks: Bank[]
  currencyLabel: string
  errors: Partial<Record<keyof DestinationAccount, string | null>>
}>()
const bankId = defineModel<string>('bankId', { required: true })
const accountType = defineModel<AccountType>('accountType', { required: true })
const accountNumber = defineModel<string>('accountNumber', { required: true })
const emit = defineEmits<{ touch: [field: keyof DestinationAccount] }>()
</script>

<template>
  <fieldset class="space-y-5">
    <legend class="text-base font-extrabold">¿Dónde recibes tus {{ currencyLabel }}?</legend>
    <BaseSelect
      v-model="bankId"
      label="Banco"
      placeholder="Selecciona tu banco"
      :options="banks.map((b) => ({ value: b.id, label: b.name }))"
      :error="errors.bankId"
      @blur="emit('touch', 'bankId')"
    />
    <div>
      <p class="mb-1.5 text-xs font-semibold text-ink-700" id="account-type-label">Tipo de cuenta</p>
      <div class="grid grid-cols-2 gap-3" role="radiogroup" aria-labelledby="account-type-label">
        <label
          v-for="type in ACCOUNT_TYPES"
          :key="type.value"
          class="flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm font-semibold transition"
          :class="accountType === type.value ? 'border-mint-500 bg-mint-100' : 'border-ink-100 hover:border-ink-300'"
        >
          <input v-model="accountType" type="radio" :value="type.value" class="accent-mint-600" />
          {{ type.label }}
        </label>
      </div>
    </div>
    <BaseInput
      v-model="accountNumber"
      label="Número de cuenta"
      inputmode="numeric"
      placeholder="Solo dígitos"
      :maxlength="20"
      :formatter="(v: string) => onlyDigits(v, 20)"
      :error="errors.accountNumber"
      hint="Ingresa el número sin guiones ni espacios"
      @update:model-value="emit('touch', 'accountNumber')"
      @blur="emit('touch', 'accountNumber')"
    />
  </fieldset>
</template>
