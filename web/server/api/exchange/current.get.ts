interface KambistaCurrent {
  bid: number
  ask: number
  date: string
  created: string
}

export default defineEventHandler(async (event) => {
  const data = await kambistaFetch<KambistaCurrent>(event, '/exchange/kambista/current')
  return { bid: data.bid, ask: data.ask, date: data.date, created: data.created }
})
