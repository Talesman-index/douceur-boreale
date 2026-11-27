// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  modules: ['@nuxtjs/tailwindcss'],
  css: [
    '~/assets/css/tokens.css',
    '~/assets/css/brands.css',
    '~/assets/css/main.css'
  ],
  app: {
    head: {
      htmlAttrs: {
        lang: 'fr-CA'
      },
      titleTemplate: '%s — Les Trois Lumières Boréales',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content: 'Maison de marques québécoise : Douceur Boréale (literie dérivée du bambou) et Saveurs Lumière (épicerie africaine & produits vivriers au Québec).'
        },
        { name: 'theme-color', content: '#F6F3ED' }
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg?v=4' },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png?v=4' },
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico?v=4' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png?v=4' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Caveat:wght@500;600;700&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&family=Instrument+Serif:ital@0;1&family=Quicksand:wght@500;600;700&family=Sora:wght@500;600;700;800&display=swap'
        }
      ]
    }
  },
  routeRules: {
    '/douceur-boreale': { redirect: { to: '/', statusCode: 301 } },
    '/douceur-boreale/catalogue': { redirect: { to: '/catalogue', statusCode: 301 } },
    '/douceur-boreale/notre-approche': { redirect: { to: '/notre-approche', statusCode: 301 } },
    '/douceur-boreale/collections/**': { redirect: { to: '/collections/**', statusCode: 301 } },
    '/douceur-boreale/produit/**': { redirect: { to: '/produit/**', statusCode: 301 } }
  },
  runtimeConfig: {
    commerceAdapter: process.env.COMMERCE_ADAPTER || 'mock',
    shopifyStorefrontToken: process.env.SHOPIFY_STOREFRONT_TOKEN || '',
    public: {
      demoMode: process.env.NUXT_PUBLIC_DEMO_MODE !== 'false',
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || 'http://localhost:3000'
    }
  },
  typescript: {
    strict: true
  }
})
