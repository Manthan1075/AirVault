
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath } from 'node:url'

export default defineConfig({
  plugins: [react(), tailwindcss()],

  resolve: {
    alias: {
      '@mui/icons-material': fileURLToPath(
        new URL('./node_modules/@mui/icons-material', import.meta.url)
      ),
      '@mui/material': fileURLToPath(
        new URL('./node_modules/@mui/material', import.meta.url)
      ),
      '@emotion/react': fileURLToPath(
        new URL('./node_modules/@emotion/react', import.meta.url)
      ),
      '@emotion/styled': fileURLToPath(
        new URL('./node_modules/@emotion/styled', import.meta.url)
      ),
    },
    dedupe: ['react', 'react-dom'],
  },
})
