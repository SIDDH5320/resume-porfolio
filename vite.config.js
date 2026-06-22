import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
// base MUST match the GitHub Pages repo name exactly (note: "porfolio", no "t")
export default defineConfig({
  plugins: [react()],
  base: '/resume-porfolio/',
})
