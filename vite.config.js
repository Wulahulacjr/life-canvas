import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  base: '/life-canvas/',
  plugins: [vue()],
  server: {
    allowedHosts: true,
  },
})
