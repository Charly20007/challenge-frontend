import { expect, loginAsDemo, test } from './fixtures'

test('crea una operación de principio a fin', async ({ page }) => {
  await page.goto('/')
  await page.getByLabel('¿Cuánto envías?').fill('500')
  await expect(page.getByLabel('Entonces recibes')).toHaveValue('1,724.00')
  await page.getByTestId('start-operation').click()

  // Sin sesión, pide login y vuelve al flujo
  await expect(page).toHaveURL(/\/login\?redirect=/)
  await loginAsDemo(page)
  await expect(page).toHaveURL('/operacion')

  // Paso 1: datos
  await page.getByRole('button', { name: 'Continuar' }).click()
  await expect(page.getByText('Selecciona el banco desde el que transfieres')).toBeVisible()

  await page.getByLabel('Banco de origen').selectOption({ label: 'Banco de Crédito del Perú' })
  await page.getByLabel('Origen de los fondos').selectOption({ label: 'Ahorros' })
  await page.getByLabel('Banco', { exact: true }).selectOption({ label: 'Banco Internacional del Perú' })
  await page.getByText('Corriente', { exact: true }).click()
  await page.getByLabel('Número de cuenta').fill('12ab34567890')
  await expect(page.getByLabel('Número de cuenta')).toHaveValue('1234567890')
  await page.getByRole('button', { name: 'Continuar' }).click()

  // Paso 2: transferencia
  await expect(page.getByRole('heading', { name: 'Transfiere a Kambista' })).toBeVisible()
  await expect(page.getByText('$ 500.00').first()).toBeVisible()
  await page.getByRole('link', { name: 'Ya realicé la transferencia' }).click()

  // Paso 3: voucher
  await page.getByLabel('Número de operación').fill('0045871')
  await page.getByTestId('voucher-input').setInputFiles({
    name: 'voucher.png',
    mimeType: 'image/png',
    buffer: Buffer.from('89504e470d0a1a0a', 'hex'),
  })
  await expect(page.getByText('voucher.png')).toBeVisible()
  await page.getByRole('button', { name: 'Enviar operación' }).click()

  // Paso 4: resumen
  await expect(page.getByRole('heading', { name: '¡Operación creada!' })).toBeVisible()
  const summary = page.getByTestId('operation-summary')
  await expect(summary).toContainText('Interbank · Corriente · 1234567890')
  await expect(summary).toContainText('0045871')
})

test('redirige al inicio si se entra a un paso sin cotización', async ({ page }) => {
  await page.goto('/login')
  await loginAsDemo(page)
  await page.goto('/operacion/voucher')
  await expect(page).toHaveURL('/')
})
