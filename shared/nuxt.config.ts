export default defineNuxtConfig({
  alias: {
    '@/components/ui': '~/shared/components/ui',
    '@/components/ui/*': '~/shared/components/ui/*',
    '@/lib/utils': '~/shared/lib/utils'
  },
  modules: ['shadcn-nuxt','@nuxtjs/tailwindcss'],
  shadcn: {
    prefix: '',
    componentDir: './components/ui'
  }
})
