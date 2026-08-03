import tailwindcss from '@tailwindcss/vite'
export default defineNuxtConfig({
  experimental: {
    appManifest: false
  },
   css: ['~~/shared/assets/css/tailwind.css'],
  tailwindcss: {
    cssPath: '~~/shared/assets/css/tailwind.css',
  },
  vite: {
    plugins: [
      tailwindcss(),
    ],
  },
  extends: [
    './shared',
    './layers/auth',
    './layers/news-update'
  ],
  modules: [
    '@nuxtjs/tailwindcss',
    'shadcn-nuxt',
    '@nuxtjs/color-mode',
    '@nuxtjs/supabase',
    '@nuxt/image',
    '@nuxt/icon'
  ],

  shadcn: {
    prefix: '',
    componentDir: './shared/components/ui'
  },
  colorMode: {
    preference: 'system',
    fallback: 'light',
    globalName: '__NUXT_COLOR_MODE__',
    componentName: 'ColorScheme',
    classPrefix: '',
    classSuffix: '',
    storage: 'localStorage',
    storageKey: 'nuxt-color-mode',
    cookieAttrs: { maxAge: 31536000, path: '/' }
  },
  supabase: {
    url: 'http://127.0.0.1:54321',
    key: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZS1kZW1vIiwicm9sZSI6ImFub24iLCJleHAiOjE5ODM4MTI5OTZ9.CRXP1A7WOeoJeXxjNni43kdQwgnWNReilDMblYTn_I0',
    redirect: false,
    redirectOptions: {
      login: '/login',
      callback: '/confirm',
      exclude: ['/register', '/login', '/api/*']
    }
  },
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true }
})
