import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * `base` musi pasowac do adresu na GitHub Pages:
 *   - strona projektu  https://user.github.io/nazwa-repo/  ->  base = '/nazwa-repo/'
 *   - domena wlasna lub https://user.github.io/            ->  base = '/'
 *
 * Workflow deploy.yml ustawia VITE_BASE automatycznie na podstawie nazwy repo,
 * wiec zwykle nie musisz tu nic zmieniac. Lokalnie (`npm run dev`) zawsze '/'.
 *
 * Uwaga: `vite preview` tez raportuje command === 'serve', a musi serwowac
 * build pod tym samym `base`, z ktorym byl zbudowany - stad `isPreview`.
 */
export default defineConfig(({ command, isPreview }) => ({
  base: command === 'serve' && !isPreview ? '/' : (process.env.VITE_BASE ?? '/'),
  plugins: [react()],
  build: {
    target: 'es2020',
    cssTarget: 'chrome91',
    assetsInlineLimit: 2048,
  },
}));
