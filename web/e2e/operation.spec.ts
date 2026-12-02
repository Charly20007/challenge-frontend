import { expect, loginAsDemo, test } from './fixtures'

test('crea una operación de principio a fin', async ({ page }) => {
  await page.goto('/login')
  await loginAsDemo(page)
  await page.getByLabel('¿Cuánto envías?').fill('500')
  await expect(page.getByLabel('Entonces recibes')).toHaveValue('1,724.00')
  await page.getByTestId('start-operation').click()

  // Paso 1: Completa
  await expect(page.getByRole('heading', { name: 'Completa los datos de tu operación' })).toBeVisible()
  const continuar = page.getByRole('button', { name: 'Continuar' })
  await expect(continuar).toBeDisabled()
  await page.getByLabel('¿Desde qué banco nos envías tu dinero?').selectOption({ label: 'Banco de Crédito del Perú' })

  // Cuenta destino: modal "Cuentas Soles" → panel "Agregar cuenta - Soles"
  await page.getByTestId('destination-account').click()
  await expect(page.getByRole('dialog', { name: 'Cuentas Soles' })).toBeVisible()
  await page.getByRole('button', { name: 'Agregar cuenta' }).click()
  const drawer = page.getByRole('dialog', { name: 'Agregar cuenta - Soles' })
  await drawer.getByLabel('Tipo de cuenta').selectOption({ label: 'Ahorros' })
  await drawer.getByLabel('Banco', { exact: true }).selectOption({ label: 'Scotiabank' })
  await drawer.getByLabel('Número de cuenta').fill('12-34')
  await expect(drawer.getByText('Solo se permiten dígitos')).toBeVisible()
  await drawer.getByLabel('Número de cuenta').fill('0001234444')
  await drawer.getByLabel('Ponle nombre a tu cuenta').fill('Sueldo')
  await drawer.getByText(/Declaro que esta cuenta es mía/).click()
  await drawer.getByTestId('save-account').click()
  await expect(page.getByTestId('destination-account')).toHaveText(/Sueldo - Scotiabank - PEN/)

  await page.getByLabel('Origen de fondos').selectOption({ label: 'Ahorros' })
  await continuar.click()

  // Paso 2: Transfiere
  await expect(page.getByRole('heading', { name: 'Transfiere a Kambista' })).toBeVisible()
  await expect(page.getByText('$ 500.00')).toBeVisible()
  await expect(page.getByText('20601708141')).toBeVisible()
  await page.getByRole('link', { name: 'Ya hice mi transferencia' }).click()

  // Paso 3: Envía tu constancia
  await expect(page.getByRole('heading', { name: 'Envía tu constancia' })).toBeVisible()
  await page.getByTestId('voucher-input').setInputFiles({
    name: 'constancia.pdf',
    mimeType: 'application/pdf',
    buffer: Buffer.from('%PDF-1.4'),
  })
  await expect(page.getByText('constancia.pdf')).toBeVisible()
  await page.getByRole('button', { name: 'Enviar constancia' }).click()

  // Constancia enviada
  await expect(page.getByRole('heading', { name: '¡Constancia enviada!' })).toBeVisible()
  const summary = page.getByTestId('operation-summary')
  await expect(summary).toContainText('S/ 1,724.00')
  await expect(summary).toContainText('15 min')

  // Aparece en el historial
  await page.getByRole('button', { name: 'Volver a inicio' }).click()
  await expect(page).toHaveURL('/')
  const menu = page.getByRole('button', { name: 'Abrir menú' })
  if (await menu.isVisible()) await menu.click()
  await page.locator('a:visible', { hasText: 'Historial de operaciones' }).click()
  await expect(page.getByText('En validación')).toBeVisible()
})

test('redirige al inicio si se entra a un paso sin cotización', async ({ page }) => {
  await page.goto('/login')
  await loginAsDemo(page)
  await page.goto('/operacion/constancia')
  await expect(page).toHaveURL('/')
})
