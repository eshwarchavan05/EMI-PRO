import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        // recharts (and the react it pulls in) changes rarely - a separate chunk caches well between deploys
        manualChunks: {
          charts: ['recharts'],
        },
      },
    },
  },
})
