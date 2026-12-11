import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/login': 'http://127.0.0.1:5000',
      '/admin/dashboard': 'http://127.0.0.1:5000',
      '/admin/cadastrarusuario': 'http://127.0.0.1:5000',
      '/admin/cadastrarpersonal': 'http://127.0.0.1:5000',
      '/admin/listarusuarios': 'http://127.0.0.1:5000',
      '/aluno': 'http://127.0.0.1:5000',
    },
  },
})
