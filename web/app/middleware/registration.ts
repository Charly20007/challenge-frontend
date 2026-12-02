/** "Completa tus datos" solo tiene sentido después de "Crea tu cuenta". */
export default defineNuxtRouteMiddleware(() => {
  const auth = useAuthStore()
  if (auth.isAuthenticated) return navigateTo('/')
  if (!auth.pendingCredentials) return navigateTo('/registro')
})
