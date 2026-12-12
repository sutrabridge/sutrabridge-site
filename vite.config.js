import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // The same build works at /, beneath /sutrabridge-site/, or on a preview host.
  base: './',
  plugins: [react()],
});
