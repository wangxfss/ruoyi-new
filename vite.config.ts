import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'
import dts from 'vite-plugin-dts'

export default defineConfig({
  plugins: [
    vue(),
    dts({
      insertTypesEntry: true,
      copyDtsFiles: true,
      include: ['packages/**/*']
    })
  ],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'packages'),
      '@@': resolve(__dirname, '.')
    }
  },
  build: {
    target: 'modules',
    lib: {
      entry: resolve(__dirname, 'packages/index.ts'),
      name: 'RuoYiVue3Components',
      formats: ['es', 'cjs'],
      fileName: (format) => `index.${format}.js`
    },
    rollupOptions: {
      external: ['vue', 'element-plus', '@element-plus/icons-vue', 'vue-router', 'axios', 'js-cookie', 'nprogress', 'pinia', '@vueuse/core'],
      output: {
        globals: {
          vue: 'Vue',
          'element-plus': 'ElementPlus',
          '@element-plus/icons-vue': 'ElementPlusIconsVue',
          'vue-router': 'VueRouter',
          axios: 'axios',
          'js-cookie': 'Cookies',
          nprogress: 'NProgress',
          pinia: 'Pinia',
          '@vueuse/core': 'VueUse'
        },
        exports: 'named'
      }
    },
    cssCodeSplit: true,
    sourcemap: true
  },
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `
          @use "${resolve(__dirname, 'packages/styles/variables.scss')}" as *;
        `
      }
    }
  }
})
