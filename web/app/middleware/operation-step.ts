/**
 * Evita entrar a un paso de la operación sin haber completado los anteriores
 * (por ejemplo, al recargar la página o escribir la URL a mano).
 */
export default defineNuxtRouteMiddleware((to) => {
  const operation = useOperationStore()
  const step = to.meta.operationStep as 'details' | 'transfer' | 'voucher' | 'success' | undefined

  if (step === 'success') {
    if (!operation.operation) return navigateTo('/')
    return
  }
  if (!operation.quote) return navigateTo('/')
  if ((step === 'transfer' || step === 'voucher') && !operation.details) return navigateTo('/operacion')
})
