export default defineNuxtRouteMiddleware(() => {
  const authCookie = useCookie('ratemate_auth')

  if (authCookie.value) {
    return navigateTo('/dashboard')
  }
})