import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'packages'),
      '@@': resolve(__dirname, '.')
    }
  },
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `
          @use "${resolve(__dirname, 'packages/styles/variables.scss')}" as *;
        `
      }
    }
  },
  server: {
    port: 3000,
    open: true
  },
  build: {
    outDir: 'example-dist'
  }
})
