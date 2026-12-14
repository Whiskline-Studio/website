// vite.config.js
import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath } from 'url'
import fs from 'fs'
import Sitemap from 'vite-plugin-sitemap'
import { applyPageMeta, pageMetaByRoute } from './scripts/seoPages.js'
import { generateOgImages } from './scripts/ogImages.js'

// ids dos projetos que têm guia (public/data/community/guides/<id>.json)
function guideProjectIds() {
  return fs
    .readdirSync('public/data/community/guides')
    .filter((file) => file.endsWith('.json'))
    .map((file) => file.replace(/\.json$/, ''))
}

// Rotas do sitemap saem dos dados reais, para não ficarem desatualizadas à mão:
// ids dos projetos (src/data/projects.ts) e dos guias (public/data/community/guides/*.json).
function sitemapRoutes(communityEnabled) {
  const projects = fs.readFileSync('src/data/projects.ts', 'utf-8')
  const projectIds = [...projects.matchAll(/^ {4}id: "([^"]+)"/gm)].map((m) => m[1])
  const routes = ['/sobre', '/labs', '/brand', ...projectIds.map((id) => `/projeto/${id}`)]
  if (communityEnabled) {
    const guideIds = fs
      .readdirSync('public/data/community/guides')
      .filter((file) => file.endsWith('.json'))
      .map((file) => file.replace(/\.json$/, ''))
    routes.push('/community', '/community/logs', '/community/archives', '/community/vault', ...guideIds.map((id) => `/community/archives/${id}`))
  }
  return routes
}

// GitHub Pages só serve arquivos que existem: /sobre sem arquivo responde HTTP 404 (o 404.html
// só redireciona via JS) e o Google não indexa páginas com 404. Gera dist/<rota>/index.html
// (cópia da home) para cada rota do sitemap: o servidor responde 200 e o Vue Router assume.
// O 404.html continua valendo para as rotas inexistentes.
// Rotas de projeto e de guia recebem também a prévia social própria (scripts/seoPages.js).
function spaRouteFiles(routes, metaByRoute = {}) {
  let outDir = 'dist'
  return {
    name: 'spa-route-files',
    apply: 'build',
    configResolved: (config) => {
      outDir = config.build.outDir
    },
    async closeBundle() {
      const html = fs.readFileSync(`${outDir}/index.html`, 'utf-8')
      for (const route of routes) {
        fs.mkdirSync(`${outDir}${route}`, { recursive: true })
        const meta = metaByRoute[route]
        fs.writeFileSync(`${outDir}${route}/index.html`, meta ? applyPageMeta(html, meta) : html)
      }
      // imagens de prévia social (só das rotas que entraram no build)
      const cards = routes.map((route) => metaByRoute[route]?.card).filter(Boolean)
      await generateOgImages(outDir, cards)
    },
  }
}

export default defineConfig(({ mode }) => {
  const routes = sitemapRoutes(loadEnv(mode, process.cwd(), '').VITE_COMMUNITY_ENABLED === 'true')
  return {
  plugins: [
    vue(),
    spaRouteFiles(routes, pageMetaByRoute(guideProjectIds())),
    Sitemap({
      hostname: 'https://whisklinestudio.com',
      dynamicRoutes: routes,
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
}
})
