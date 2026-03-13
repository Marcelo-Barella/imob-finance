// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxt/test-utils/module'],
  css: ['~/assets/css/main.css'],
  app: {
    head: {
      title: 'imob-finance',
      meta: [
        { name: 'description', content: 'Real estate finance management frontend' }
      ],
      htmlAttrs: {
        lang: 'pt-BR'
      }
    }
  }
})
