<script setup lang="ts">
definePageMeta({ layout: 'auth', middleware: 'auth' })
useHead({ title: '¡Registro exitoso! · Kambista' })

const auth = useAuthStore()
</script>

<template>
  <div class="text-center">
    <p class="text-xs font-bold tracking-widest text-mint-600 uppercase">Paso 2 de 2</p>
    <div class="success-badge mx-auto mt-6 grid size-24 place-items-center rounded-full bg-mint-100">
      <svg class="size-12 text-mint-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true">
        <path class="check" stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
      </svg>
    </div>
    <h1 class="mt-6 text-3xl font-extrabold">¡Listo, {{ auth.user?.firstName }}!</h1>
    <p class="mx-auto mt-3 max-w-sm text-sm text-ink-500">
      Tus datos fueron registrados correctamente. Ya puedes cotizar y realizar tu primera operación de cambio.
    </p>

    <dl class="mx-auto mt-8 max-w-sm space-y-3 rounded-2xl bg-ink-50 p-5 text-left text-sm">
      <div class="flex justify-between gap-4">
        <dt class="text-ink-500">Nombre</dt>
        <dd class="font-semibold">{{ auth.user?.firstName }} {{ auth.user?.lastName }}</dd>
      </div>
      <div class="flex justify-between gap-4">
        <dt class="text-ink-500">{{ auth.user?.documentType }}</dt>
        <dd class="font-semibold">{{ auth.user?.documentNumber }}</dd>
      </div>
      <div class="flex justify-between gap-4">
        <dt class="text-ink-500">Correo</dt>
        <dd class="truncate font-semibold">{{ auth.user?.email }}</dd>
      </div>
    </dl>

    <BaseButton to="/" class="mt-8">Empezar a cambiar</BaseButton>
  </div>
</template>

<style scoped>
.success-badge {
  animation: pop 0.45s cubic-bezier(0.34, 1.56, 0.64, 1) both;
}
.check {
  stroke-dasharray: 24;
  stroke-dashoffset: 24;
  animation: draw 0.4s 0.3s ease-out forwards;
}
@keyframes pop {
  from {
    transform: scale(0.4);
    opacity: 0;
  }
}
@keyframes draw {
  to {
    stroke-dashoffset: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .success-badge,
  .check {
    animation: none;
    stroke-dashoffset: 0;
  }
}
</style>
