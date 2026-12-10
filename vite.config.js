import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// GitHub Pages serves the site from /Portfolio/, Netlify serves it from the root.
const base = process.env.NETLIFY ? '/' : '/Portfolio/'

export default defineConfig({ plugins: [react(), tailwindcss()], base })
