import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'node:path'
import { generateStaticSeoPages } from './scripts/seoRoutes.mjs'

function klcSeoPrerenderPlugin() {
  return {
    name: 'klc-seo-prerender',
    closeBundle() {
      generateStaticSeoPages(path.resolve(__dirname, 'dist'))
    }
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    klcSeoPrerenderPlugin(),
  ],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('framer-motion')) return 'vendor-motion';
            if (id.includes('lucide-react')) return 'vendor-icons';
            if (id.includes('react')) return 'vendor-react';
          }
        },
      },
    },
  },
})
