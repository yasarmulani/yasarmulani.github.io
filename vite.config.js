import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// User site (yasarmulani.github.io) is served from the domain root, so base is '/'.
export default defineConfig({
  plugins: [react()],
  base: '/',
  // Shown in the footer as "Last updated …".
  define: {
    __UPDATED__: JSON.stringify(new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })),
  },
});
