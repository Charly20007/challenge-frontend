<script setup lang="ts">
/** Set mínimo de íconos SVG (trazo 1.8, estilo lineal como el Figma). */
const props = withDefaults(defineProps<{ name: keyof typeof ICONS; size?: number }>(), { size: 20 })

const ICONS = {
  'chevron-down': 'M6 9l6 6 6-6',
  'chevron-left': 'M15 18l-6-6 6-6',
  eye: 'M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12zm10 3a3 3 0 100-6 3 3 0 000 6z',
  'eye-off': 'M3 3l18 18M10.6 10.6a3 3 0 004.2 4.2M9.9 5.1A10 10 0 0112 5c6.4 0 10 7 10 7a17 17 0 01-3.2 4M6.6 6.6A17 17 0 002 12s3.6 7 10 7a9.7 9.7 0 005.4-1.6',
  info: 'M12 22a10 10 0 100-20 10 10 0 000 20zm0-6v-5m0-3h.01',
  close: 'M6 6l12 12M18 6L6 18',
  copy: 'M9 9h10v12H9zM5 15V3h10',
  check: 'M5 13l4 4L19 7',
  swap: 'M4 12a8 8 0 0113.7-5.7L20 8.6M20 4v4.6h-4.6M20 12a8 8 0 01-13.7 5.7L4 15.4M4 20v-4.6h4.6',
  upload: 'M12 16V4m0 0l-4 4m4-4l4 4M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2',
  image: 'M4 5h16v14H4zM4 15l4-4 5 5M14 13l2-2 4 4M15 9h.01',
  home: 'M12 3a9 9 0 100 18 9 9 0 000-18zm0 4v10m-3-7.5c0-1 1.3-1.8 3-1.8s3 .8 3 1.8-1.3 1.7-3 2-3 1-3 2 1.3 1.8 3 1.8 3-.8 3-1.8',
  history: 'M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h4',
  card: 'M3 6h18v12H3zM3 10h18M7 15h3',
  gift: 'M4 11h16v10H4zM3 7h18v4H3zM12 7v14M12 7S10 3 8 3.5 7 7 12 7zm0 0s2-4 4-3.5S17 7 12 7z',
  percent: 'M5 19L19 5M7 9a2 2 0 100-4 2 2 0 000 4zm10 10a2 2 0 100-4 2 2 0 000 4z',
  chart: 'M3 17l5-5 4 3 7-8M14 7h5v5',
  coin: 'M12 21a9 9 0 100-18 9 9 0 000 18zm-3-9h6m-3-3v6',
  help: 'M12 22a10 10 0 100-20 10 10 0 000 20zm-2.5-13a2.5 2.5 0 015 .5c0 1.7-2.5 2-2.5 4m0 3h.01',
  user: 'M12 12a4 4 0 100-8 4 4 0 000 8zm-7 9a7 7 0 0114 0',
  logout: 'M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10',
  plus: 'M12 5v14M5 12h14',
  trash: 'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13',
  calculator: 'M6 3h12v18H6zM9 7h6M9 12h.01M12 12h.01M15 12h.01M9 16h.01M12 16h.01M15 16h.01',
  transfer: 'M4 8h13l-3-3M20 16H7l3 3',
  wallet: 'M3 7h16v12H3zM3 7l12-3v3M16 13h2',
  document: 'M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6',
  sparkles: 'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z',
  phone: 'M8 2h8v20H8zM11 18h2',
  award: 'M12 15a6 6 0 100-12 6 6 0 000 12zm-3.5 4.5L8 22l4-2 4 2-.5-2.5M9 14l-1 5m7-5l1 5',
} as const

const path = computed(() => ICONS[props.name])
</script>

<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.8"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path :d="path" />
  </svg>
</template>
