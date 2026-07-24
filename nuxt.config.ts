// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  experimental: {
    appManifest: false
  },
  extends: ['./shared'],
  alias: {
    '@/components/ui': '~/shared/components/ui',
    '@/components/ui/*': '~/shared/components/ui/*',
    '@/lib/utils': '~/app/lib/utils'
  },
  modules:[
    '@nuxtjs/tailwindcss',
    'shadcn-nuxt',
    '@nuxtjs/color-mode',
    '@nuxt/icon'
  ],
  
  shadcn: {
    prefix: '',
    componentDir: './shared/components/ui'
  },
  colorMode: {
    preference: 'system', // default value of $colorMode.preference
    fallback: 'light', // fallback value if not system preference found
    globalName: '__NUXT_COLOR_MODE__',
    componentName: 'ColorScheme',
    classPrefix: '',
    classSuffix: '',
    storage: 'localStorage', // or 'sessionStorage' or 'cookie'
    storageKey: 'nuxt-color-mode',
    cookieAttrs: { maxAge: 31536000, path: '/' }
  },
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true }
})