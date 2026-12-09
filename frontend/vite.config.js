// vite.config.js
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'
import Sitemap from 'vite-plugin-sitemap'

export default defineConfig({
  plugins: [
    vue(),
    Sitemap({
      hostname: 'https://whisklinestudio.com',
      dynamicRoutes: ['/projeto', '/sobre', '/labs', '/projeto/tales-of-bloomrise'],
      exclude: ['/404'],
      trailingSlash: false,
    }),
  ],
  base: '/',

  build: {
    rollupOptions: {
      output: {
        // separa as libs estaveis: ficam em cache entre deploys do codigo do site
        manualChunks: {
          vue: ['vue', 'vue-router', 'pinia'],
          vueuse: ['@vueuse/core', '@vueuse/head'],
        },
      },
    },
  },

  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})