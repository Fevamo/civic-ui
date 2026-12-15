import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vitest/config'
import vue from '@vitejs/plugin-vue'
import { playgroundCatalog } from './scripts/playground-catalog.mjs'

export default defineConfig({
  // The same virtual catalog the playground renders, so a test can import
  // playground/src/data/catalog.js.
  plugins: [vue(), playgroundCatalog()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      // Same as in vite.config.js, so playground tests don't need dist/.
      'civic-ui': fileURLToPath(new URL('./src/index.js', import.meta.url))
    }
  },
  test: {
    environment: 'jsdom',
    include: ['test/**/*.spec.js'],
    setupFiles: ['./test/setup.js']
  }
})
