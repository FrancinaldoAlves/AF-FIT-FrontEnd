import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const flask = 'http://127.0.0.1:5000'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/login': flask,
      '/logout': flask,
      '/admin': flask,
      '/aluno': flask,
      '/personal': flask,
      '/planos': flask,
    },
  },
})
