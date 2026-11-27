export default defineEventHandler((event) => {
  const config = useRuntimeConfig(event)
  return {
    status: 'ok',
    service: 'les-trois-lumieres-boreales',
    adapter: config.commerceAdapter || 'mock',
    demoMode: Boolean(config.public.demoMode),
    timestamp: new Date().toISOString()
  }
})
