import { expect, loginAsDemo, test } from './fixtures'

test.describe('Autenticación y onboarding', () => {
  test('sin sesión redirige al login', async ({ page }) => {
    await page.goto('/')
    await expect(page).toHaveURL(/\/login/)
    await expect(page.getByRole('heading', { name: 'Inicia sesión' })).toBeVisible()
  })

  test('valida el login en tiempo real y muestra credenciales incorrectas', async ({ page }) => {
    await page.goto('/login')
    const submit = page.getByRole('button', { name: 'Inicia sesión' })
    await expect(submit).toBeDisabled()

    await page.getByLabel('Correo electrónico').fill('correo-malo')
    await expect(page.getByText('Ingresa un correo electrónico válido')).toBeVisible()

    await page.getByLabel('Correo electrónico').fill('nadie@correo.com')
    await page.getByLabel('Contraseña', { exact: true }).fill('Clave2026')
    await submit.click()
    await expect(page.getByText('Credenciales incorrectas')).toBeVisible()
  })

  test('inicia sesión con la cuenta demo y muestra el panel', async ({ page }) => {
    await page.goto('/login')
    await loginAsDemo(page)
    await expect(page).toHaveURL('/')
    await expect(page.getByRole('heading', { name: 'Inicio' })).toBeVisible()
    // En pantallas pequeñas la barra superior oculta el saldo de Koinks
    if ((page.viewportSize()?.width ?? 0) >= 640) await expect(page.getByText(/Tienes\s+2,500\s+Koinks/)).toBeVisible()
    else await expect(page.getByRole('button', { name: /Menú de usuario: Ejemplo/ })).toBeVisible()
  })

  test('registro: crea tu cuenta, DUPLICATE_DNI, INVALID_PHONE y éxito', async ({ page }) => {
    await page.goto('/registro')
    await page.getByLabel('Correo electrónico').fill(`ana${Date.now()}@correo.com`)
    await page.getByLabel('Contraseña', { exact: true }).fill('Clave2026')
    await page.getByLabel('Confirma tu contraseña').fill('Clave2026')
    await page.getByRole('button', { name: 'Continuar' }).click()

    await expect(page.getByRole('heading', { name: 'Completa tus datos' })).toBeVisible()
    await page.getByLabel('Nombres completos').fill('Ana Lucía Pérez')
    await page.getByLabel('Tipo de documento').selectOption('DNI')
    await page.getByLabel('Número de documento').fill('12345678')
    await page.getByLabel('Celular').fill('987111222')
    await page.getByLabel('Fecha de nacimiento').fill('20051995')
    await page.getByText(/He leído y acepto/).click()
    await page.getByText(/Acepto de manera expresa/).click()

    const submit = page.getByRole('button', { name: 'Continuar' })
    await submit.click()
    await expect(page.getByText('DNI en uso')).toBeVisible()

    await page.getByLabel('Número de documento').fill('11223344')
    await page.getByLabel('Celular').fill('999999999')
    await submit.click()
    await expect(page.getByText('Celular inválido')).toBeVisible()

    await page.getByLabel('Celular').fill('987111222')
    await submit.click()
    await expect(page.getByRole('heading', { name: /¡Felicitaciones Ana, tu perfil ha sido creado!/ })).toBeVisible()
  })

  test('valida la mayoría de edad', async ({ page }) => {
    await page.goto('/registro')
    await page.getByLabel('Correo electrónico').fill(`menor${Date.now()}@correo.com`)
    await page.getByLabel('Contraseña', { exact: true }).fill('Clave2026')
    await page.getByLabel('Confirma tu contraseña').fill('Clave2026')
    await page.getByRole('button', { name: 'Continuar' }).click()
    await page.getByLabel('Fecha de nacimiento').fill(`0101${new Date().getFullYear() - 10}`)
    await page.getByLabel('Fecha de nacimiento').blur()
    await expect(page.getByText('Debes ser mayor de edad para registrarte')).toBeVisible()
  })
})
