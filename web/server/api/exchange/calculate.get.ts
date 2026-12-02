const CURRENCIES = ['PEN', 'USD'] as const
type Currency = (typeof CURRENCIES)[number]

const isCurrency = (value: unknown): value is Currency =>
  typeof value === 'string' && (CURRENCIES as readonly string[]).includes(value)

export default defineEventHandler(async (event) => {
  const { originCurrency, destinationCurrency, amount } = getQuery(event)
  const parsedAmount = Number(amount)

  if (
    !isCurrency(originCurrency) ||
    !isCurrency(destinationCurrency) ||
    originCurrency === destinationCurrency ||
    !Number.isFinite(parsedAmount) ||
    parsedAmount < 0
  ) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      data: {
        success: false,
        data: {
          name: 'SERVER_ERROR',
          title: 'Datos inválidos',
          message: 'Revisa el monto y las monedas de la operación.',
        },
      },
    })
  }

  return kambistaFetch(event, '/exchange/calculates', {
    originCurrency,
    destinationCurrency,
    amount: String(parsedAmount),
    active: 'S',
  })
})
