import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { jsonApiPlugin } from './vite-plugin-api.js'

export default defineConfig({
  plugins: [react(), tailwindcss(), jsonApiPlugin()],
  server: {
    proxy: {},
  },
})
