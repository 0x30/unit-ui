import { defineConfig } from '@playwright/test'

const baseURL = 'http://localhost:4174/unit-ui/'

export default defineConfig({
  testDir: 'e2e',
  use: { baseURL, locale: 'zh-CN' },
  webServer: { command: 'pnpm build && pnpm preview --port 4174 --strictPort', url: baseURL },
})
