import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  css: ['~/assets/css/main.css'],
  vite: {
    plugins: [tailwindcss()],
  },
  experimental: {
    defaults: {
      nuxtLink: {
        prefetchOn: { visibility: false, interaction: true },
      },
    },
  },
  nitro: {
    compressPublicAssets: { gzip: true, brotli: true },
    routeRules: {
      '/osp-media/v1/**': { headers: { 'cache-control': 'public, max-age=31536000, immutable' } },
      '/osp-header/**': { headers: { 'cache-control': 'public, max-age=3600, must-revalidate' } },
      '/osp-home/icons/**': { headers: { 'cache-control': 'public, max-age=3600, must-revalidate' } },
      '/osp-contact/**': { headers: { 'cache-control': 'public, max-age=3600, must-revalidate' } },
    },
  },
  app: {
    head: {
      htmlAttrs: { lang: 'ru' },
      title: 'OSP OSM',
    },
  },
})
