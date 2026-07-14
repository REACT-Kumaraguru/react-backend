import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),tailwindcss()],
  resolve: {
    // The embedded project sources (e.g. projectCom/khyora-main) are checked in
    // with their own package.json + node_modules from when they were standalone
    // apps. Without dedupe, a bare `react`/`react-router-dom` import inside one of
    // them resolves to ITS nested copy first: two Reacts ("Invalid hook call") and
    // a second Router context that can't see the host's <BrowserRouter>.
    dedupe: ['react', 'react-dom', 'react-router-dom', 'gsap', 'lenis'],
  },
  server: {
    host: true,
    proxy: {
      '/api': { target: 'http://localhost:4000', changeOrigin: true },
      '/uploads': { target: 'http://localhost:4000', changeOrigin: true },
    },
  },
})
