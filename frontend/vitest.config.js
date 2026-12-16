import { defineConfig } from 'vitest/config'
import { fileURLToPath } from 'url'

// Testes unitários dos composables puros (sem DOM): ambiente node.
export default defineConfig({
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  test: { environment: 'node', setupFiles: ['./vitest.setup.js'], include: ['src/**/*.test.ts'] },
})
