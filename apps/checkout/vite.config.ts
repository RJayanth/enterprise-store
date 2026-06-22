import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Sets the correct baseline for Vite's chunk output pathing
  base: '/projects/ecommerce/checkout/',
});