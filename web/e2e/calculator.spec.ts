import { expect, test } from './fixtures'

test.describe('Calculadora', () => {
  test('muestra el tipo de cambio y calcula en tiempo real', async ({ page }) => {
    await page.goto('/')
    await expect(page.getByText('3.448', { exact: true }).first()).toBeVisible()
    await expect(page.getByText('3.487', { exact: true }).first()).toBeVisible()

    await page.getByLabel('¿Cuánto envías?').fill('100')
    await expect(page.getByLabel('Entonces recibes')).toHaveValue('344.80')
  })

  test('invierte la dirección del cambio', async ({ page }) => {
    await page.goto('/')
    await page.getByLabel('¿Cuánto envías?').fill('3487')
    await page.getByRole('button', { name: 'Invertir monedas' }).click()
    await expect(page.getByLabel('Entonces recibes')).toHaveValue('1,000.00')
  })

  test('deshabilita la operación sin monto', async ({ page }) => {
    await page.goto('/')
    await page.getByLabel('¿Cuánto envías?').fill('')
    await expect(page.getByText('Ingresa un monto')).toBeVisible()
    await expect(page.getByTestId('start-operation')).toBeDisabled()
  })
})
