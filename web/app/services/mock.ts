/** Simula la latencia de red de un servicio real. */
export function delay(ms = 700): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export function randomId(prefix = ''): string {
  return `${prefix}${Math.random().toString(36).slice(2, 8).toUpperCase()}`
}
