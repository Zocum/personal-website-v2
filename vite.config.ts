import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      // one HTML page per address: / and /la-palma-energy/ (static, so search engines and link previews see each page)
      input: {
        main: resolve(__dirname, 'index.html'),
        laPalmaEnergy: resolve(__dirname, 'la-palma-energy/index.html'),
      },
    },
  },
})
