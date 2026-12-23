import { tanstackRouter } from '@tanstack/router-plugin/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  // GitHub Pages 的地址是 0x30.github.io/unit-ui/
  base: '/unit-ui/',
  plugins: [tanstackRouter({ autoCodeSplitting: true }), react()],
  resolve: { tsconfigPaths: true },
})
