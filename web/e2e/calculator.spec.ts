import { expect, loginAsDemo, test } from './fixtures'

test.describe('Calculadora', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login')
    await loginAsDemo(page)
  })

  test('muestra Compra/Venta y calcula en tiempo real', async ({ page }) => {
    await expect(page.getByRole('tab', { name: 'Compra: 3.448' })).toHaveAttribute('aria-selected', 'true')
    await expect(page.getByRole('tab', { name: 'Venta: 3.487' })).toBeVisible()
    await page.getByLabel('¿Cuánto envías?').fill('100')
    await expect(page.getByLabel('Entonces recibes')).toHaveValue('344.80')
  })

  test('la pestaña Venta invierte la dirección del cambio', async ({ page }) => {
    await page.getByLabel('¿Cuánto envías?').fill('3487')
    await page.getByRole('tab', { name: /Venta/ }).click()
    await expect(page.getByLabel('Entonces recibes')).toHaveValue('1,000.00')
  })

  test('aplica el cupón MICASA21', async ({ page }) => {
    await page.getByLabel('Cupón').fill('NOEXISTE')
    await page.getByRole('button', { name: 'Aplicar' }).click()
    await expect(page.getByText('El cupón ingresado no existe o ya expiró.')).toBeVisible()

    await page.getByLabel('Cupón').fill('micasa21')
    await page.getByRole('button', { name: 'Aplicar' }).click()
    await expect(page.getByText(/Cupón MICASA21 aplicado/)).toBeVisible()
    await expect(page.getByLabel('Entonces recibes')).toHaveValue('3,459.00')
  })

  test('deshabilita la operación sin monto', async ({ page }) => {
    await page.getByLabel('¿Cuánto envías?').fill('')
    await expect(page.getByText('Ingresa un monto')).toBeVisible()
    await expect(page.getByTestId('start-operation')).toBeDisabled()
  })
})
