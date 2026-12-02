<script setup lang="ts">
import { ACCOUNT_TYPES, catalogService } from '~/services/catalog.service'
import type { AccountType, BankAccount } from '~/types/catalog'
import type { Currency } from '~/types/exchange'
import { isDigits, minLength, required } from '~/utils/validators'

/** "Agregar cuenta - Soles/Dólares" del Figma: panel lateral de dos columnas. */
const props = defineProps<{ open: boolean; currency: Currency }>()
const emit = defineEmits<{ close: []; saved: [account: BankAccount] }>()

const accounts = useAccountsStore()
const BANK_OPTIONS = catalogService.getBanks().map((b) => ({ value: b.id, label: b.name }))
const TYPE_OPTIONS = ACCOUNT_TYPES.map((t) => ({ value: t.value, label: t.label }))
const CURRENCIES: { value: Currency; label: string }[] = [
  { value: 'PEN', label: 'Soles' },
  { value: 'USD', label: 'Dólares' },
]

const { values, errors, isValid, touch, validate, reset } = useForm(
  {
    accountType: '' as AccountType | '',
    bankId: '',
    currency: props.currency as Currency,
    accountNumber: '',
    alias: '',
    isOwner: false,
  },
  {
    accountType: [required('Selecciona el tipo de cuenta')],
    bankId: [required('Selecciona el banco')],
    accountNumber: [
      required('Ingresa el número de cuenta'),
      isDigits,
      minLength(10, 'El número de cuenta debe tener al menos 10 dígitos'),
    ],
    isOwner: [required('Debes declarar que la cuenta es tuya')],
  },
)

const infoVisible = ref(true)

watch(
  () => props.open,
  (open) => {
    if (open) {
      reset()
      values.currency = props.currency
      infoVisible.value = true
    }
  },
)

function onSubmit() {
  if (!validate() || !values.accountType) return
  const account = accounts.add({
    accountType: values.accountType,
    bankId: values.bankId,
    currency: values.currency,
    accountNumber: values.accountNumber,
    alias: values.alias.trim(),
  })
  emit('saved', account)
}
</script>

<template>
  <BaseDrawer :open="open" :title="`Agregar cuenta - ${values.currency === 'USD' ? 'Dólares' : 'Soles'}`" @close="emit('close')">
    <form class="grid gap-x-12 gap-y-5 md:grid-cols-2" novalidate @submit.prevent="onSubmit">
      <div class="space-y-5">
        <p class="text-sm">
          La cuenta que registres <strong>debe estar a tu nombre</strong> (titular de este perfil en Kambista)
        </p>
        <BaseSelect
          v-model="values.accountType"
          label="Tipo de cuenta"
          :options="TYPE_OPTIONS"
          :error="errors.accountType"
          @blur="touch('accountType')"
        />
        <BaseSelect v-model="values.bankId" label="Banco" :options="BANK_OPTIONS" :error="errors.bankId" @blur="touch('bankId')" />
        <Transition name="fade">
          <BaseAlert
            v-if="infoVisible"
            variant="info"
            message="Operamos en Lima con todos los bancos. Y en provincia con el BCP y cuentas digitales Interbank."
            dismissible
            @dismiss="infoVisible = false"
          />
        </Transition>
        <fieldset>
          <legend class="mb-1.5 text-xs text-ink-700">Moneda</legend>
          <div class="grid grid-cols-2 gap-4" role="radiogroup">
            <button
              v-for="option in CURRENCIES"
              :key="option.value"
              type="button"
              role="radio"
              :aria-checked="values.currency === option.value"
              class="h-9 rounded-md border border-ink-900 text-[11px] font-medium uppercase transition"
              :class="values.currency === option.value ? 'bg-ink-900 text-white' : 'bg-white text-ink-900 hover:bg-ink-50'"
              @click="values.currency = option.value"
            >
              {{ option.label }}
            </button>
          </div>
        </fieldset>
      </div>

      <div class="space-y-5">
        <BaseInput
          v-model="values.accountNumber"
          label="Número de cuenta"
          inputmode="numeric"
          :maxlength="20"
          placeholder="Escribe tu cuenta destino"
          :error="errors.accountNumber"
          @update:model-value="touch('accountNumber')"
          @blur="touch('accountNumber')"
        />
        <BaseInput v-model="values.alias" label="Ponle nombre a tu cuenta" :maxlength="30" placeholder="Escribe un alias" />
        <BaseCheckbox v-model="values.isOwner" :error="errors.isOwner" @update:model-value="touch('isOwner')">
          <strong class="text-ink-900">Declaro que esta cuenta es mía y NO de un tercero</strong><br />
          De no cumplir con lo anterior, la operación podría ser anulada.
        </BaseCheckbox>
        <BaseButton type="submit" block :disabled="!isValid" data-testid="save-account">Agregar cuenta</BaseButton>
      </div>
    </form>
  </BaseDrawer>
</template>
