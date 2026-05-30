import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  // GitHub Pages: https://fraktalxcx.github.io/arena-shop/
  base: mode === 'production' ? '/arena-shop/' : '/',
  plugins: [react()],
}))
