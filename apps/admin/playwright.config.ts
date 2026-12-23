import { defineConfig } from '@playwright/test'

const baseURL = 'http://localhost:4173'

export default defineConfig({
  testDir: 'e2e',
  use: { baseURL, locale: 'zh-CN' },
  webServer: { command: 'pnpm build && pnpm preview --strictPort', url: baseURL },
})
