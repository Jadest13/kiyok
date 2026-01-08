import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

import { vanillaExtractPlugin } from '@vanilla-extract/vite-plugin';
import path from 'node:path';

// https://vite.dev/config/
export default defineConfig({
  resolve: {
    alias: {
      '@kiyok/shared': path.resolve(__dirname, '../../packages/shared/src/index.ts'),
    },
  },
  plugins: [
    vanillaExtractPlugin(),
    react()],
})
