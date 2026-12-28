import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        // Split large/stable deps into their own chunks for better caching.
        manualChunks: {
          three: ['three'],
          vendor: ['react', 'react-dom', 'animejs', 'lucide-react'],
        },
      },
    },
  },
});
