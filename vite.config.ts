import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { securityHeaders } from './scripts/hosting-headers'

export default defineConfig({
  base: './',
  appType: 'mpa',
  build: {
    rollupOptions: { input: { portfolio: 'index.html', projects: 'projects/index.html' } },
  },
  preview: { headers: securityHeaders },
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'portfolio-preview-canonical-paths',
      configurePreviewServer(server) {
        server.middlewares.use((request, response, next) => {
          if (!('url' in request) || typeof request.url !== 'string') return next()
          const url = new URL(request.url, 'http://localhost')
          const aliases: Record<string, string> = {
            '/index.html': '/',
            '/projects': '/projects/',
            '/projects/index.html': '/projects/',
          }
          const target = aliases[url.pathname]
          if (!target) return next()
          response.writeHead(301, { Location: target + url.search })
          response.end()
        })
      },
    },
  ],
})
