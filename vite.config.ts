import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
  server: {
    proxy: {
      '/api': {
        target: 'http://172.18.0.2:30001', // ✅ CORRECT - your actual backend URL
        changeOrigin: true,
      },
    },
  },
})
