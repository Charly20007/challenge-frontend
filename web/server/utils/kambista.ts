import type { H3Event } from 'h3'

/**
 * Hace la petición a la API pública de Kambista desde el servidor de Nuxt.
 * Así evitamos problemas de CORS y centralizamos el manejo de errores.
 */
export async function kambistaFetch<T>(event: H3Event, path: string, query?: Record<string, string>) {
  const { kambistaApiBase } = useRuntimeConfig(event)
  try {
    return await $fetch<T>(path, {
      baseURL: kambistaApiBase,
      query,
      timeout: 10_000,
      retry: 1,
    })
  } catch (error) {
    console.error(`[kambista] ${path} falló`, error)
    throw createError({
      statusCode: 502,
      statusMessage: 'Bad Gateway',
      data: {
        success: false,
        data: {
          name: 'SERVER_ERROR',
          title: 'Servicio no disponible',
          message: 'No pudimos obtener el tipo de cambio. Inténtalo nuevamente en unos segundos.',
        },
      },
    })
  }
}
