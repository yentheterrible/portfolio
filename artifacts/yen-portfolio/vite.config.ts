import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), tailwindcss()],
  server: { port: Number(process.env.PORT || 5173), strictPort: true },
  build: {
    copyPublicDir: !isSsrBuild,
    outDir: 'dist/public',
    emptyOutDir: true,
  },
  appType: 'mpa',
  preview: { port: Number(process.env.PORT || 4173) },
}));
