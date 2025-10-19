import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/Carita-Alam/', // ganti dengan nama repo di GitHub
})
