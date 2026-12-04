import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: './' garante que os caminhos funcionem no GitHub Pages,
// mesmo quando o site fica em https://usuario.github.io/nome-do-repositorio/
export default defineConfig({
  plugins: [react()],
  base: './',
})
