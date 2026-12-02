<template>
  <div class="grid min-h-dvh lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
    <aside class="relative hidden overflow-hidden bg-ink-900 p-12 text-white lg:flex lg:flex-col lg:justify-between">
      <NuxtLink to="/" aria-label="Ir al inicio"><AppLogo dark /></NuxtLink>
      <div class="relative z-10 max-w-sm">
        <h2 class="text-4xl leading-tight font-extrabold">
          Cambia dólares y soles <span class="text-mint-500">sin salir de casa</span>
        </h2>
        <p class="mt-4 text-ink-300">El mejor tipo de cambio, transferencias rápidas y seguras desde tu banca por internet.</p>
      </div>
      <p class="text-xs text-ink-500">Rápido · Seguro · Al mejor tipo de cambio</p>
      <div class="absolute -right-24 -bottom-24 size-96 rounded-full bg-mint-500/10 blur-2xl" aria-hidden="true" />
      <div class="absolute top-1/3 -right-10 size-40 rounded-full border-[24px] border-mint-500/20" aria-hidden="true" />
    </aside>
    <main class="flex flex-col px-4 py-8 sm:px-8">
      <NuxtLink to="/" class="mb-8 lg:hidden" aria-label="Ir al inicio"><AppLogo /></NuxtLink>
      <div class="m-auto w-full max-w-lg">
        <slot />
      </div>
    </main>
  </div>
</template>
