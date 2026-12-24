import { configDefaults, defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    exclude: [...configDefaults.exclude, 'dist/**', 'public/learning/adaptive.test.mjs'],
    testTimeout: 20000,
    fileParallelism: false,
    environment: 'jsdom',
    setupFiles: ['./src/library/testSetup.js'],
    globals: true,
    css: true,
  },
});
