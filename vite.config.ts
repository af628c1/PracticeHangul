import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
// Pages are pre-rendered after the build by scripts/prerender.js (see npm run build)
export default defineConfig({
  // Served from the root of practicehangul.com
  base: '/',
  plugins: [react(), tailwindcss()],
})
