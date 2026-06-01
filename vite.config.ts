import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        // Target HTTPS directly: the host 301-redirects HTTP to HTTPS, and
        // following that cross-origin redirect from the browser breaks non-GET
        // requests such as DELETE.
        target: 'https://showroom.eis24.me',
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path.replace(/^\/api/, '/c300/api/v4/test'),
      },
    },
  },
});
