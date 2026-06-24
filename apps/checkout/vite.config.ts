import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Nests it cleanly directly under your new standalone root domain
  base: '/checkout/',
});