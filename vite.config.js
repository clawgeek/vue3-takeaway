import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src')
    }
  },
  css: {
    preprocessorOptions: {
      less: {
        // 可在此注入全局 less 变量
      }
    }
  },
  server: {
    host: '0.0.0.0',
    port: 5173,
    open: true
  }
})
