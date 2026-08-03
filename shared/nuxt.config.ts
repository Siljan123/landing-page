import { createResolver } from 'nuxt/kit'
import { defineNuxtConfig } from 'nuxt/config'
const { resolve } = createResolver(import.meta.url)

export default defineNuxtConfig({

  css: [resolve('./assets/css/tailwind.css')],
  modules: ['shadcn-nuxt','@nuxtjs/tailwindcss'],
  
})
