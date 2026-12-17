import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Use relative base or /Ibnukhaldun/ for GitHub Pages compatibility
export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
});
