import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { arunovaApiPlugin } from './server/arunovaProxy.js';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), arunovaApiPlugin()],
  server: {
    port: 3000,
    open: false,
    host: true
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          motion: ['framer-motion'],
          icons: ['lucide-react']
        }
      }
    }
  }
});
