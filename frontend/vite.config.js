// vite.config.js
import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath } from 'url'
import fs from 'fs'
import Sitemap from 'vite-plugin-sitemap'

// Rotas do sitemap saem dos dados reais, para não ficarem desatualizadas à mão:
// ids dos projetos (src/data/projects.ts) e dos guias (public/data/community/guides/*.json).
function sitemapRoutes(communityEnabled) {
  const projects = fs.readFileSync('src/data/projects.ts', 'utf-8')
  const projectIds = [...projects.matchAll(/^ {4}id: "([^"]+)"/gm)].map((m) => m[1])
  const routes = ['/sobre', '/labs', ...projectIds.map((id) => `/projeto/${id}`)]
  if (communityEnabled) {
    const guideIds = fs
      .readdirSync('public/data/community/guides')
      .filter((file) => file.endsWith('.json'))
      .map((file) => file.replace(/\.json$/, ''))
    routes.push('/community', '/community/logs', '/community/archives', ...guideIds.map((id) => `/community/archives/${id}`))
  }
  return routes
}

export default defineConfig(({ mode }) => ({
  plugins: [
    vue(),
    Sitemap({
      hostname: 'https://whisklinestudio.com',
      dynamicRoutes: sitemapRoutes(loadEnv(mode, process.cwd(), '').VITE_COMMUNITY_ENABLED === 'true'),
      exclude: ['/404'],
      trailingSlash: false,
      generateRobotsTxt: true,
      robots: [{ userAgent: '*', allow: '/' }],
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
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
}))
