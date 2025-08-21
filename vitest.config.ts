/// <reference types="vitest" />
import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    name: 'app',
    environment: 'jsdom',
    globals: true,
    setupFiles: './vitest.setup.ts',
  },
})
