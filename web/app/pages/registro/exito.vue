<script setup lang="ts">
definePageMeta({ layout: 'onboarding', middleware: 'auth' })
useHead({ title: '¡Perfil creado! · Kambista' })

const auth = useAuthStore()
</script>

<template>
  <section class="mx-auto flex max-w-sm flex-col items-center pt-10 text-center">
    <IllustrationBadge icon="phone" size="lg" class="success-pop" />
    <h1 class="mt-6 text-lg font-bold">¡Felicitaciones {{ auth.user?.firstName }}, tu perfil ha sido creado!</h1>
    <p class="mt-3 text-xs text-ink-700">Ya puedes empezar a <em>Kambiar</em> con la mejor tasa del mercado</p>
    <BaseButton to="/" class="mt-8 w-56">Continuar</BaseButton>
  </section>
</template>

<style scoped>
.success-pop {
  animation: pop 0.45s cubic-bezier(0.34, 1.56, 0.64, 1) both;
}
@media (prefers-reduced-motion: reduce) {
  .success-pop {
    animation: none;
  }
}
</style>
