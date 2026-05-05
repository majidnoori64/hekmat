// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from "@tailwindcss/vite";
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['./assets/css/main.css'],
  modules: ['@whoj/nuxt3-axios'],
  axios: {
    baseURL: 'https://api.example.com',
    credentials: true,
    progress: true,
    debug: true, // Enable in development
    autoImport: {
      enabled: true // Auto-import $axios and useAxios
    }
  },
  vite: {
    plugins: [
      tailwindcss(),
    ],
  },
})
