import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base: '/stadium-deportes/',
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          // Vendor chunks - librerías externas
          'vendor-react': ['react', 'react-dom', 'react-router-dom'],
          'vendor-ui': ['lucide-react'],
          'vendor-query': ['@tanstack/react-query'],
          'vendor-carousel': ['swiper', 'embla-carousel-react', 'embla-carousel-autoplay'],
          'vendor-animation': ['gsap', '@gsap/react'],
        }
      }
    },
    // Aumentar ligeramente el límite para evitar warnings innecesarios
    chunkSizeWarningLimit: 550
  }
})
