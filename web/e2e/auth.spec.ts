import { expect, loginAsDemo, test } from './fixtures'

test.describe('Autenticación y onboarding', () => {
  test('valida el login en tiempo real y muestra credenciales incorrectas', async ({ page }) => {
    await page.goto('/login')
    await page.getByLabel('Correo electrónico').fill('correo-malo')
    await expect(page.getByText('Ingresa un correo electrónico válido')).toBeVisible()

    await page.getByLabel('Correo electrónico').fill('nadie@correo.com')
    await page.getByLabel('Contraseña', { exact: true }).fill('Clave2026')
    await page.getByRole('button', { name: 'Iniciar sesión' }).click()
    await expect(page.getByText('Credenciales incorrectas')).toBeVisible()
  })

  test('inicia sesión con la cuenta demo', async ({ page }) => {
    await page.goto('/login')
    await loginAsDemo(page)
    await expect(page).toHaveURL('/')
    await expect(page.getByRole('button', { name: 'Cerrar sesión' })).toBeVisible()
  })

  test('muestra DUPLICATE_DNI e INVALID_PHONE y luego registra', async ({ page }) => {
    await page.goto('/registro')
    await page.getByLabel('Nombres').fill('Ana Lucía')
    await page.getByLabel('Apellidos').fill('Pérez')
    await page.getByLabel('Número de documento').fill('12345678')
    await page.getByLabel('Fecha de nacimiento').fill('1995-05-20')
    await page.getByLabel('Celular').fill('987111222')
    await page.getByLabel('Correo electrónico').fill(`ana${Date.now()}@correo.com`)
    await page.getByLabel('Contraseña', { exact: true }).fill('Clave2026')
    await page.getByLabel(/Acepto los términos/).check()

    await page.getByRole('button', { name: 'Crear cuenta' }).click()
    await expect(page.getByText('DNI en uso')).toBeVisible()

    await page.getByLabel('Número de documento').fill('11223344')
    await page.getByLabel('Celular').fill('999999999')
    await page.getByRole('button', { name: 'Crear cuenta' }).click()
    await expect(page.getByText('Celular inválido')).toBeVisible()

    await page.getByLabel('Celular').fill('987111222')
    await page.getByRole('button', { name: 'Crear cuenta' }).click()
    await expect(page.getByRole('heading', { name: '¡Listo, Ana Lucía!' })).toBeVisible()
  })

  test('valida la mayoría de edad', async ({ page }) => {
    await page.goto('/registro')
    const year = new Date().getFullYear() - 10
    await page.getByLabel('Fecha de nacimiento').fill(`${year}-01-01`)
    await expect(page.getByText('Debes ser mayor de edad para registrarte')).toBeVisible()
  })
})
