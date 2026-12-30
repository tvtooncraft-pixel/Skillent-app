import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  publicDir: 'public',
  // Keep the GitHub Pages path on the website; use relative assets inside Android.
  base: process.env.CAPACITOR_BUILD === 'true' ? './' : '/Skillent-app/'
})
