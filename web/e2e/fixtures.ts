import { test as base, expect } from '@playwright/test'

export const RATE = { bid: 3.448, ask: 3.487, date: '2026-12-01', created: '2026-12-02T00:00:00Z' }

/** Mockea la API de tipo de cambio para que los tests sean deterministas. */
export const test = base.extend({
  page: async ({ page }, use) => {
    await page.route('**/api/exchange/current', (route) => route.fulfill({ json: RATE }))
    await page.route('**/api/exchange/calculate**', (route) => {
      const url = new URL(route.request().url())
      const origin = url.searchParams.get('originCurrency')
      const amount = Number(url.searchParams.get('amount'))
      const rate = origin === 'PEN' ? RATE.ask : RATE.bid
      const exchange = origin === 'PEN' ? amount / rate : amount * rate
      return route.fulfill({
        json: {
          rate,
          exchange: Math.round(exchange * 100) / 100,
          tc: { bid: RATE.bid, ask: RATE.ask },
          data: { operate: true, msg: 'Puede operar' },
          savings: { amount: '1.00', currency: 'S/' },
        },
      })
    })
    // Espera a que Vue hidrate antes de interactuar (evita perder lo que se escribe)
    const goto = page.goto.bind(page)
    page.goto = async (url, options) => {
      const response = await goto(url, options)
      await page.waitForFunction(() => !!(document.querySelector('#__nuxt') as { __vue_app__?: unknown } | null)?.__vue_app__)
      return response
    }
    await use(page)
  },
})

export { expect }

export async function loginAsDemo(page: import('@playwright/test').Page) {
  await page.getByLabel('Correo electrónico').fill('demo@kambista.com')
  await page.getByLabel('Contraseña', { exact: true }).fill('Kambista123')
  await page.getByRole('button', { name: 'Iniciar sesión' }).click()
  await page.waitForURL((url) => !url.pathname.startsWith('/login'))
}
