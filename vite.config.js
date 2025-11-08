import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  root: path.resolve(__dirname, 'frontend'), // 👈 Diz ao Vite onde está o "main.jsx" e o index.html
  build: {
    outDir: path.resolve(__dirname, 'dist'), // 👈 Define onde o build será gerado (fora da pasta frontend)
    emptyOutDir: true
  }
})
