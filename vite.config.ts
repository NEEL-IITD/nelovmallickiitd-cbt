import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'nelov-youtube-latest-api',
      configureServer(server) {
        server.middlewares.use('/api/youtube/latest', async (req, res) => {
          const { handleYouTubeLatestRequest } = await import('./api/_lib/youtubeLatestHandler.js');
          return handleYouTubeLatestRequest(req, res, {
            'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS',
            'Access-Control-Allow-Headers': 'Content-Type'
          });
        });
      }
    }
  ],
  envPrefix: ['VITE_', 'NEXT_PUBLIC_'],
  server: {
    port: 3000,
    open: true,
  },
});
