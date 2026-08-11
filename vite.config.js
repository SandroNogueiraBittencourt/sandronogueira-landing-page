import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: "sandronogueira-landing-page",
  build: {
    outDir: 'docs'
  }
})
