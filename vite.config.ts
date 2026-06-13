import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
export default defineConfig({
  plugins: [react()],
  base: '/certificate-tracker-pro/',
  build: { outDir: 'dist' }
})
