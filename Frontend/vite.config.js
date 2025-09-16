import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
 // Correct import for Flowbite plugin

// Vite config with React and Flowbite plugins
export default defineConfig({
  plugins: [react()]  // Add both plugins
});
